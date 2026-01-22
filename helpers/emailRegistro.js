import nodemailer from "nodemailer";
import templateBase from "./templateBase.js";

const emailRegistro = async (datos) => {
    const transport = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    const { email, nombre, token } = datos;

    const html = templateBase({
        titulo: "Confirma tu cuenta",
        mensaje: `Hola <strong>${nombre}</strong>,<br /><br />
              Tu cuenta ya está lista. Solo necesitás confirmarla haciendo clic en el botón.`,
        botonTexto: "Confirmar cuenta",
        botonLink: `${process.env.FRONTEND_URL}/confirmar/${token}`
    });
    
    const info = await transport.sendMail({
        from: 'APV <trassensjoaquin@gmail.com>',
        to: email,
        subject: "Comprueba tu cuenta en APV",
        html
    })
    console.log("Mensaje enviado: %s", info.messageId)
}

export default emailRegistro