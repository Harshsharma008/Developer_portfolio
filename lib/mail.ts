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

// Initialize EmailJS with your public key
const initializeEmailJS = () => {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '2QMd122AJIdMwehJM'
  
  if (publicKey) {
    try {
      emailjs.init(publicKey)
    } catch (error) {
      console.error("EmailJS initialization error:", error)
    }
  }
}

export async function sendEmail(data: EmailData) {
  try {
    // Initialize EmailJS if not already initialized
    initializeEmailJS()

    // Get EmailJS credentials from environment variables or use fallback
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_cfxkytc'
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_2xc9dmu'
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '2QMd122AJIdMwehJM'

    // Validate required fields
    if (!data.name || !data.email || !data.message) {
      throw new Error("Name, email, and message are required fields")
    }

    // Prepare template parameters for EmailJS
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      to_email: 'Harsh.sharma@email.com', // Your email address where you want to receive messages
      subject: data.subject || 'New Contact Form Submission',
      message: data.message,
      reply_to: data.email, // Allows you to reply directly to the sender
    }

    // Send email using EmailJS
    const result = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    )

    // Check if the email was sent successfully
    if (result.status === 200) {
      return {
        success: true,
        message: "Email sent successfully!",
        result
      }
    } else {
      throw new Error("Failed to send email")
    }
  } catch (error: any) {
    console.error("EmailJS Error:", error)
    
    // Provide user-friendly error messages
    let errorMessage = "Failed to send message. Please try again or contact me directly."
    
    // Check for specific Gmail API errors
    if (error.text && error.text.includes("Invalid grant")) {
      errorMessage = "Gmail connection expired. The service is being reconnected. Please try again in a moment, or contact me directly at Harsh.sharma@email.com"
    } else if (error.text) {
      errorMessage = `Email service error: ${error.text}`
    } else if (error.message) {
      if (error.message.includes("Invalid grant") || error.message.includes("reconnect")) {
        errorMessage = "Gmail connection expired. The service is being reconnected. Please try again in a moment, or contact me directly at Harsh.sharma@email.com"
      } else {
        errorMessage = error.message
      }
    }
    
    throw new Error(errorMessage)
  }
}
