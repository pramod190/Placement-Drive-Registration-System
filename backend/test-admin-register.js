const testData = {
    username: `testadmin-${Date.now()}`,
    password: "AdminPassword123"
};

console.log('Testing admin registration with:', testData);

try {
    const response = await fetch('http://localhost:5000/api/admin/adminRegister', {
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
