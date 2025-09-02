const nodemailer = require("nodemailer");
const fs = require("fs");

// Cargar la plantilla HTML desde un archivo
const htmlTemplate = fs.readFileSync("plantilla.html", "utf8");

// Configurar el transporte SMTP (ejemplo con Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "javiera.michelle@lafontestetica.cl",
    pass: "mytv ijsu iwna xirm"
  }
});

// Enviar el correo
async function enviarCorreo() {
  await transporter.sendMail({
    from: '"Lafont Estética" <agenda@lafontestetica.cl>',
    to: "javiera.michelle@lafontestetica.cl",
    subject: "Confirmación de tu cita test - Lafont Estética",
    html: htmlTemplate
  });

  console.log("Correo enviado con éxito 🚀");
}

enviarCorreo().catch(console.error);
