const apiKey = 'AIzaSyA3fCo91fcCmxL3ZeX-LJ7jncNSuJWDssk';
fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ parts: [{ text: "Hello" }] }]
  })
}).then(res => res.json()).then(console.log).catch(console.error);
