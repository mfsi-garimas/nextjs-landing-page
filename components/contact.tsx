"use client"
import { useActionState } from "react";
import { handleSubmit } from "@/lib/handleSubmit";
import Image from "next/image";
import ContactAnimation from "./animations/contact";
export default function Contact() {
    const [state, formAction] =useActionState(handleSubmit, {errors: null})
    return (
        <section className="contact-section container" id="contact">
            <div className="contact-card row">
            <div className="col-12 col-md-6 contact-left">
                <ContactAnimation />
            </div>
            <div className="col-12 col-md-6 contact-right">
                <h4 className="form-title">Let&apos;s Talk!</h4>
                {( state.message && state.errors == null) && (<p className="formStatus">{state.message}</p>)}
                <form action={formAction}>
                <div className="mb-3">
                    <input type="text" name="name" className="form-control" placeholder="What's your name?" required />
                    {state.errors?.name && (<div className="text-red-500 text-sm">{state.errors.name[0]}</div>)}
                </div>
                <div className="mb-3">
                    <input type="email" name="email" className="form-control" placeholder="What's your email address?" required />
                    {state.errors?.email && (<div className="text-red-500 text-sm">{state.errors.email[0]}</div>)}
                </div>
                <div className="mb-3">
                    <input type="tel" name="phone" className="form-control" placeholder="What's your phone number?"  required/>
                    {state.errors?.phone && (<div className="text-red-500 text-sm">{state.errors.phone[0]}</div>)}
                </div>
                <div className="mb-3">
                    <textarea className="form-control" name="message" placeholder="How can we help you?" required></textarea>
                    {state.errors?.message && (<div className="text-red-500 text-sm">{state.errors.message[0]}</div>)}
                </div>
                <button type="submit" className="btn btn-request">Send Request</button>
                </form>
            </div>
            </div>
        </section>
    )
}