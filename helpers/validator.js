const Ticket = require("../src/models/Ticket");
const User = require("../src/models/User")

const isEmailValid = async(email = '') => {
 //Verificar si el correo existe 
 const currentUser = await User.findOne({email});

 if (!currentUser){
  return resp.status(400).json({
   msg: 'The email/password is invalid -email'
  })
 }
}

const isUserById = async(id) => {
    //Verificar si el usuario existe 
    const existingUser = await User.findById(id);
   
    if ( !existingUser){
    throw new Error (`el id no existe :${id}`);
    }
   }
   
   const isTicketById = async(id) => {
    //Verificar si el ticket existe 
    const existingTicket = await Ticket.findById(id);
   
    if ( !existingTicket){
    throw new Error (`el id no existe :${id}`);
    }
   }
   module.exports ={
    isUserById,
    isTicketById
   }