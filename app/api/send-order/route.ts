import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customer, items, totalPrice } = body

    // Format the order details for the email
    const itemsList = items
      .map(
        (item: any) => `${item.name} (${item.size}) x ${item.quantity} - ${item.currency}${item.price * item.quantity}`,
      )
      .join("\n")

    const orderDetails = `
New Order from ${customer.name}

Customer Information:
Name: ${customer.name}
Email: ${customer.email}
Phone: ${customer.phone}
Address: ${customer.address}
City: ${customer.city}
Notes: ${customer.notes || "None"}

Order Items:
${itemsList}

Total: ৳${totalPrice}
`

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number.parseInt(process.env.EMAIL_PORT || "587"),
      secure: process.env.EMAIL_SECURE === "true",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    })

    // Send the email
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: "zyroapparelsbd@gmail.com",
      subject: `New Order from ${customer.name}`,
      text: orderDetails,
      html: `
        <h1>New Order from ${customer.name}</h1>
        
        <h2>Customer Information:</h2>
        <p><strong>Name:</strong> ${customer.name}</p>
        <p><strong>Email:</strong> ${customer.email}</p>
        <p><strong>Phone:</strong> ${customer.phone}</p>
        <p><strong>Address:</strong> ${customer.address}</p>
        <p><strong>City:</strong> ${customer.city}</p>
        <p><strong>Notes:</strong> ${customer.notes || "None"}</p>
        
        <h2>Order Items:</h2>
        <ul>
          ${items
            .map(
              (item: any) =>
                `<li>${item.name} (${item.size}) x ${item.quantity} - ${item.currency}${item.price * item.quantity}</li>`,
            )
            .join("")}
        </ul>
        
        <h2>Total: ৳${totalPrice}</h2>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending order email:", error)
    return NextResponse.json({ error: "Failed to send order email" }, { status: 500 })
  }
}

