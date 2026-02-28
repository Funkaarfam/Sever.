import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    // Enable CORS so your website can talk to this API
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method === 'POST') {
        const { name, email, issue, desc } = req.body;

        try {
            const data = await resend.emails.send({
                from: 'DripDeck <onboarding@resend.dev>', // Use your verified domain if you have one
                to: [email],
                subject: `Signal Received: ${issue}`,
                html: `
                    <div style="font-family: sans-serif; background: #000; color: #fff; padding: 40px; border-radius: 20px;">
                        <h1 style="color: #3b82f6;">SIGNAL_CONFIRMED</h1>
                        <p>Hello <strong>${name}</strong>,</p>
                        <p>We have successfully received your transmission regarding: <strong>${issue}</strong>.</p>
                        <p style="background: #111; padding: 15px; border-radius: 10px; color: #888;">
                            "${desc}"
                        </p>
                        <p>An operator will review your signal shortly.</p>
                        <hr style="border: 0; border-top: 1px solid #222; margin: 20px 0;">
                        <small style="color: #444;">DRIPDECK CLOUD SYSTEMS // OVERRIDE ENABLED</small>
                    </div>
                `
            });

            return res.status(200).json({ success: true, data });
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    } else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}