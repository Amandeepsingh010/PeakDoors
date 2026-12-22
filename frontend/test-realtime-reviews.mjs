import { io } from 'socket.io-client';

const apiUrl = process.env.VITE_API_URL || 'http://localhost:5000/api';
const socketUrl = apiUrl.replace(/\/api$/, '');
const suffix = Date.now();

const request = async (path, options = {}) => {
  const response = await fetch(`${apiUrl}${path}`, options);
  const data = await response.json().catch(() => ({}));
  return { response, data };
};

const register = async (label) => {
  return request('/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: `${label} Test ${suffix}`,
      email: `${label.toLowerCase()}-${suffix}@test.peakdoors.ca`,
      password: 'TestPass123!',
      confirmPassword: 'TestPass123!',
    }),
  });
};

const socket = io(socketUrl, { transports: ['websocket', 'polling'] });

const reviewEvent = new Promise((resolve, reject) => {
  const timeout = setTimeout(() => reject(new Error('Timed out waiting for Socket.IO review event')), 8000);
  socket.once('newReview', (review) => {
    clearTimeout(timeout);
    resolve(review);
  });
});

socket.on('connect_error', (error) => {
  console.error('Socket.IO connection error:', error.message);
});

try {
  await new Promise((resolve, reject) => {
    socket.once('connect', resolve);
    socket.once('connect_error', reject);
  });

  const unauthorized = await request('/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating: 5, comment: 'Unauthorized test review' }),
  });

  const authorSignup = await register('Author');
  const otherSignup = await register('Other');

  if (!authorSignup.response.ok || !otherSignup.response.ok) {
    throw new Error(`Test signup failed: ${authorSignup.data.message || otherSignup.data.message}`);
  }

  const authorToken = authorSignup.data.token;
  const otherToken = otherSignup.data.token;

  const created = await request('/reviews', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authorToken}`,
    },
    body: JSON.stringify({
      rating: 5,
      title: 'Realtime authorization test',
      comment: 'This temporary review verifies Socket.IO and ownership protection.',
      serviceType: 'Garage Door Repair',
      location: 'Test City, BC',
    }),
  });

  if (!created.response.ok) {
    throw new Error(`Review create failed: ${created.data.message}`);
  }

  const review = await reviewEvent;
  const reviewId = created.data.review._id;

  const crossDelete = await request(`/reviews/${reviewId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${otherToken}` },
  });

  const authorDelete = await request(`/reviews/${reviewId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${authorToken}` },
  });
  const authorDeleteSucceeded = authorDelete.response.status === 200;

  console.log(JSON.stringify({
    unauthorizedCreateBlocked: unauthorized.response.status === 401,
    authorSignupSucceeded: authorSignup.response.ok,
    otherSignupSucceeded: otherSignup.response.ok,
    reviewCreated: created.response.status === 201,
    socketEventReceived: review._id === reviewId,
    otherUserDeleteBlocked: crossDelete.response.status === 403,
    authorDeleteSucceeded: authorDelete.response.status === 200,
  }, null, 2));

  const passed =
    unauthorized.response.status === 401 &&
    authorSignup.response.ok &&
    otherSignup.response.ok &&
    created.response.status === 201 &&
    review._id === reviewId &&
    crossDelete.response.status === 403 &&
    authorDeleteSucceeded;

  if (!passed) process.exitCode = 1;
} finally {
  socket.disconnect();
}
