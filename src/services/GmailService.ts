import nodemailer from 'nodemailer'

export class GmailService {
    transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_KEY,
        },
    });

    sendEmail = async (to: string, subject: string, body: string) => {
        const info = await this.transporter.sendMail({
            from: 'IDKproject',
            to: to,
            subject: subject,
            text: body,
        }).catch(console.error);

        return info ? info.messageId : null;
    }
}