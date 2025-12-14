// interface EmailData {
//   name: string
//   email: string
//   subject: string
//   message: string
// }

// export async function sendEmail(data: EmailData) {
//   try {
//     // Using EmailJS for client-side email sending
//     const response = await fetch("/api/send-email", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(data),
//     })

//     if (!response.ok) {
//       throw new Error("Failed to send email")
//     }

//     return await response.json()
//   } catch (error) {
//     console.error("Error sending email:", error)
//     throw error
//   }
// }

// // Alternative client-side implementation using EmailJS
// export async function sendEmailWithEmailJS(data: EmailData) {
//   try {
//     // This would require EmailJS setup
//     // For now, we'll simulate the email sending
//     console.log("Sending email with data:", data)

//     // Simulate API delay
//     await new Promise((resolve) => setTimeout(resolve, 1000))

//     return { success: true, message: "Email sent successfully!" }
//   } catch (error) {
//     console.error("Error sending email:", error)
//     throw error
//   }
// }
"use client"

import emailjs from "@emailjs/browser"

export interface EmailData {
  name: string
  email: string
  message: string
  subject: string
}

export async function sendEmail(data: EmailData) {
  try {
    const result = await emailjs.send(
      'service_cfxkytc',
      'template_2xc9dmu',
      {
        from_name: data.name,
        from_email: data.email,
        message:  data.message,
        subject: data?.subject
      },
      '2QMd122AJIdMwehJM'
    )

    return result
  } catch (error) {
    console.error("EmailJS Error:", error)
    throw error
  }
}
