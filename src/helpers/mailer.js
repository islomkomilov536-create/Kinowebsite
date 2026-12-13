import nodemailer from "nodemailer";
import { config } from "dotenv";
config()


const transporter =nodemailer.createTransport({
    service:"Email",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
});

const sendEmailMessage=async(to,username)=>{
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to,
        subject:"Kinolar maskani Kino dunyo",
        html:`<h1>Assalamu aleykum ${username}hush kelibsiz Kino.uzga <h1>`
    })
}
const SendOtpMail=async(email,Otp)=>{
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:email,
        subject:"Tasdiqlash kodi",
        html:`<p1>Sizni tasdiqlash kodingiz ${Otp}.Bu kod 5 daqiqa amal qiladi
          <p1>`
    })
}
export {
    sendEmailMessage,
    SendOtpMail
}