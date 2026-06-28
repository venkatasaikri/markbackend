const BASE_URL = 'http://localhost:5000/api';

async function request(endpoint, method, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  
  const data = await res.json();
  if (!res.ok) {
    console.error(`❌ [${method}] ${endpoint} FAILED`, data);
  } else {
    console.log(`✅ [${method}] ${endpoint} SUCCESS`);
  }
  return data;
}

async function runTests() {
  console.log('--- STARTING API TESTS ---');

  // 1. Login as Librarian
  console.log('\nLogging in as Librarian...');
  const librarianLogin = await request('/auth/login', 'POST', {
    email: 'admin@library.com',
    password: 'admin123'
  });
  const librarianToken = librarianLogin.token;

  // 2. Add a Book
  console.log('\nAdding a new book...');
  const book = await request('/books', 'POST', {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: `ISBN-${Date.now()}`,
    category: 'Fiction',
    quantity: 2
  }, librarianToken);
  const bookId = book.data._id;

  // 3. Register a new member
  console.log('\nRegistering a new member...');
  const memberEmail = `member${Date.now()}@test.com`;
  await request('/auth/register', 'POST', {
    name: 'Test Member',
    email: memberEmail,
    password: 'password123',
    role: 'member'
  });

  // 4. Login as Member
  console.log('\nLogging in as Member...');
  const memberLogin = await request('/auth/login', 'POST', {
    email: memberEmail,
    password: 'password123'
  });
  const memberToken = memberLogin.token;

  // 5. Get available books
  console.log('\nFetching all books...');
  await request('/books', 'GET', null, memberToken);

  // 6. Borrow a book
  console.log('\nBorrowing the book...');
  await request(`/books/${bookId}/borrow`, 'POST', null, memberToken);

  // 7. Check My Borrowed Books
  console.log('\nChecking my borrowed books...');
  const borrowedBooks = await request('/members/me/books', 'GET', null, memberToken);
  console.log(`Currently borrowed: ${borrowedBooks.count} books`);

  // 8. Return the book
  console.log('\nReturning the book...');
  await request(`/books/${bookId}/return`, 'POST', null, memberToken);

  console.log('\n--- ALL TESTS COMPLETED ---');
}

runTests().catch(console.error);
