import { Resend } from "resend";
import templateBase from "./templateBase.js";

const emailRegistro = async ({ email, nombre, token }) => {
    if (!process.env.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY no está definida");
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const html = templateBase({
        titulo: "Confirmá tu cuenta",
        mensaje: `Hola <strong>${nombre}</strong>,<br /><br />
        Tu cuenta ya está lista. Solo necesitás confirmarla haciendo clic en el botón.`,
        botonTexto: "Confirmar cuenta",
        botonLink: `${process.env.FRONTEND_URL}/confirmar/${token}`
    });

    await resend.emails.send({
        from: "APV <onboarding@resend.dev>", // luego lo personalizamos
        to: "trassensjoaquin@gmail.com",
        subject: "Confirmá tu cuenta en APV",
        html
    });
};

export default emailRegistro;
