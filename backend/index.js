import express from 'express';

const app = express();

const PORT = process.env.PORT || 1000;

app.get('/', (req, res) => {
    res.send ('hello world');
})

app.listen(PORT, () => console.log(`Server started on port ${PORT}`))