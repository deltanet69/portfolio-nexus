"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

type FormData = {
    full_name: string;
    email: string;
    phone: string;
    needs: string;
    category: string;
    location: string;
    message: string;
};

export default function ContactForm() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        setSuccessMessage("");
        setErrorMessage("");

        try {
            const { error } = await supabase
                .from('contacts')
                .insert([data]);

            if (error) {
                console.error("Supabase Error:", error);
                throw error;
            }

            setSuccessMessage("Thank you! Your message has been sent successfully.");
            reset();
        } catch (error) {
            setErrorMessage("Something went wrong. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                    <label className="label"><span className="label-text">Full Name</span></label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        className={`input input-bordered w-full ${errors.full_name ? 'input-error' : ''}`}
                        {...register("full_name", { required: "Full name is required" })}
                    />
                    {errors.full_name && <span className="text-error text-sm mt-1">{errors.full_name.message}</span>}
                </div>

                <div className="form-control">
                    <label className="label"><span className="label-text">Email Address</span></label>
                    <input
                        type="email"
                        placeholder="john@example.com"
                        className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                        {...register("email", {
                            required: "Email is required",
                            pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                        })}
                    />
                    {errors.email && <span className="text-error text-sm mt-1">{errors.email.message}</span>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                    <label className="label"><span className="label-text">Phone Number</span></label>
                    <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="input input-bordered w-full"
                        {...register("phone")}
                    />
                </div>

                <div className="form-control">
                    <label className="label"><span className="label-text">Location</span></label>
                    <input
                        type="text"
                        placeholder="City, Country"
                        className="input input-bordered w-full"
                        {...register("location")}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                    <label className="label"><span className="label-text">Category</span></label>
                    <select className="select select-bordered w-full" {...register("category")}>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Mobile App">Mobile App</option>
                        <option value="Design">Design</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="form-control">
                    <label className="label"><span className="label-text">Client Needs</span></label>
                    <input
                        type="text"
                        placeholder="e.g. New Website, Redesign, Consultation"
                        className="input input-bordered w-full"
                        {...register("needs")}
                    />
                </div>
            </div>

            <div className="form-control">
                <label className="label"><span className="label-text">Message</span></label>
                <textarea
                    className="textarea textarea-bordered h-32"
                    placeholder="Tell us more about your project..."
                    {...register("message", { required: "Message is required" })}
                ></textarea>
                {errors.message && <span className="text-error text-sm mt-1">{errors.message.message}</span>}
            </div>

            {successMessage && <div className="alert alert-success">{successMessage}</div>}
            {errorMessage && <div className="alert alert-error">{errorMessage}</div>}

            <button type="submit" className="btn bg-[#FD0001] hover:bg-[#D90000] text-white border-none w-full" disabled={isLoading}>
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : "Send Message"}
            </button>
        </form>
    );
}
