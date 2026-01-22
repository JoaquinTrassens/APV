import nodemailer from "nodemailer";
import templateBase from "./templateBase.js";

const emailOlvidePassword = async (datos) => {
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
        titulo: "Restablecer contraseña",
        mensaje: `Hola <strong>${nombre}</strong>,<br /><br />
        Recibimos una solicitud para restablecer tu contraseña.`,
        botonTexto: "Cambiar contraseña",
        botonLink: `${process.env.FRONTEND_URL}/olvide-password/${token}`
    });

    const info = await transport.sendMail({
        from: 'APV <trassensjoaquin@gmail.com>',
        to: email,
        subject: "Restablece tu Password en APV",
        html
    })
    console.log("Mensaje enviado: %s", info.messageId)
}

export default emailOlvidePassword