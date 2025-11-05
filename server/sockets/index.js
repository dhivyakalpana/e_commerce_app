export const initSocket = (io) => {
    io.on ('connection', (socket) => {
        console.log('New WS connection: ', socket.id);

        socket.on('joinOrderRoom', (orderId) => {
            socket.join(orderId);
        })

        socket.on('leaveOrderRoom', (orderId) => {
            socket.leave(orderId);
        })

        socket.on('disconnect', ()=> {
            console.log('Socket disconnected', socket.id);
        })
    })
}

