const testData = {
    name: "Test Student",
    email: `teststudent-${Date.now()}@example.com`,
    password: "TestPassword123",
    branch: "CSE",
    cgpa: 8.5
};

console.log('Testing student registration with:', testData);

try {
    const response = await fetch('http://localhost:5000/api/student/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testData)
    });
    
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
} catch (error) {
    console.error('Error:', error.message);
}
