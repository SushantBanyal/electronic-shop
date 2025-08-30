import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

@Component({
  selector: 'app-contactus',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './contactus.html',
  styleUrls: ['./contactus.css']
})
export class Contactus {
  contactForm: FormGroup;
  isSending = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  submitForm() {
    if (this.contactForm.valid) {
      this.isSending = true;

      const formData = this.contactForm.value;

      emailjs.send(
        'service_wcfit0b',       // ✅ Your Service ID
        'template_4xkl2v7',      // ✅ Your Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message
        },
        'aN6wMrKdKR4lAtXB8'      // ✅ Your Public Key
      )
      .then((response: EmailJSResponseStatus) => {
        alert('✅ Message sent successfully!');
        this.contactForm.reset();
        this.isSending = false;
      })
      .catch((error) => {
        console.error('❌ Failed to send message:', error);
        alert('Something went wrong. Please try again later.');
        this.isSending = false;
      });

    } else {
      alert('⚠️ Please fill all required fields correctly.');
    }
  }
}
