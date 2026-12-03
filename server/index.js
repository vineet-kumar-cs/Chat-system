const http = require('http')
const express = require('express');
const { Server } = require('socket.io');
const cors = require('cors')


const app = express();
const IOserver = http.createServer(app);
const io = new Server(IOserver, {
    cors:{
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST']
    }
});

app.use(cors());
let onlineUsers = [];

io.on('connection', (socket)=>{

    console.log('user connected ', socket.id);

    socket.on('newUser', (saveuser)=>{

        const alreadyExist = onlineUsers.some((u)=> u.id === socket.id);
        if(!alreadyExist){
         onlineUsers.push({ id: socket.id, saveuser });   
        }
        io.emit('AllSaveUsers', onlineUsers)  
    })

    socket.on('msgss', (mbhejo)=>{
        io.emit('bcmess', mbhejo)
    })


    socket.on('disconnect', ()=>{
        onlineUsers = onlineUsers.filter((u)=> u.id !== socket.id );
        io.emit('AllSaveUsers', onlineUsers);
    });
});


app.get('/', (req, res)=>{
    res.send('hooo')
})

IOserver.listen(2000, ()=>{
    console.log('server run at 2000')
})

