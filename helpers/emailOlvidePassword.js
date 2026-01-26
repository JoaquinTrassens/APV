import { Resend } from "resend";
import templateBase from "./templateBase.js";

const emailOlvidePassword = async ({ email, nombre, token }) => {
    if (!process.env.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY no está definida");
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const html = templateBase({
        titulo: "Restablecé tu password",
        mensaje: `Hola <strong>${nombre}</strong>,<br /><br />
        Recibimos una solicitud para restablecer tu contraseña.
        Si fuiste vos, hacé clic en el botón de abajo.`,
        botonTexto: "Restablecer password",
        botonLink: `${process.env.FRONTEND_URL}/olvide-password/${token}`
    });

    await resend.emails.send({
        from: "APV <onboarding@resend.dev>",
        to: "trassensjoaquin@gmail.com",
        subject: "Restablecé tu password en APV",
        html
    });
};

export default emailOlvidePassword;
