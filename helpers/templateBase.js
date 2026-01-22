const templateBase = ({ titulo, mensaje, botonTexto, botonLink }) => {
    return `
  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>${titulo}</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f4f6f8; font-family: Arial, Helvetica, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; margin:40px 0; border-radius:8px; overflow:hidden;">
            
            <!-- Header -->
            <tr>
              <td style="background:#4f46e5; padding:20px; text-align:center;">
                <h1 style="color:#ffffff; margin:0; font-size:24px;">
                  APV
                </h1>
              </td>
            </tr>

            <!-- Content -->
            <tr>
              <td style="padding:30px;">
                <h2 style="color:#111827; margin-top:0;">
                  ${titulo}
                </h2>

                <p style="color:#374151; font-size:16px; line-height:1.5;">
                  ${mensaje}
                </p>

                <div style="text-align:center; margin:30px 0;">
                  <a href="${botonLink}"
                     style="background:#4f46e5; color:#ffffff; text-decoration:none; padding:14px 24px; border-radius:6px; font-weight:bold; display:inline-block;">
                    ${botonTexto}
                  </a>
                </div>

                <p style="color:#6b7280; font-size:14px;">
                  Si no realizaste esta acción, podés ignorar este email.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background:#f9fafb; padding:15px; text-align:center; font-size:12px; color:#9ca3af;">
                © ${new Date().getFullYear()} APV - Administrador de Pacientes
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};

export default templateBase;
