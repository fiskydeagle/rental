import React, { useState } from "react";
import {Button, Container} from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import AnimationTitles from "../components/functions/AnimationTitles";
import {Navigation} from "swiper/modules";

function LandingPage() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = { name: "", email: "" };

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";

    setErrors(newErrors);

    // check if no errors
    if (!newErrors.name && !newErrors.email) {
      alert(`Form submitted:\nName: ${form.name}\nEmail: ${form.email}`);
      setForm({ name: "", email: "" });
    }
  };

  return (
    <div className="landing-page">
      <Container>
        <div className="hero text-center mb-4">
          <AnimationTitles
              title={`Welcome to Our Service`}
              className="title mx-auto"
          />
          <p className="gray-50 mt-3 mb-5">
            Your solution for modern web experiences
          </p>
          <Button>Get Started</Button>
        </div>

        <div className="features mb-4">
          <div className="features-item px-3 py-4">
            <div className="d-flex gap-2">
              <svg className="feature-icon" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                <g fill="#ffffff"><path d="M216 120v96h-64v-64h-48v64H40v-96a8 8 0 0 1 2.34-5.66l80-80a8 8 0 0 1 11.32 0l80 80A8 8 0 0 1 216 120" opacity=".2"/><path d="m219.31 108.68l-80-80a16 16 0 0 0-22.62 0l-80 80A15.87 15.87 0 0 0 32 120v96a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8v-56h32v56a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8v-96a15.87 15.87 0 0 0-4.69-11.32M208 208h-48v-56a8 8 0 0 0-8-8h-48a8 8 0 0 0-8 8v56H48v-88l80-80l80 80Z"/></g>
              </svg>
              <AnimationTitles
                  title={`Feature 1`}
                  className="text-white h4 "
              />
            </div>
            <p className="gray-50 mt-3">
              Your solution for modern web experiences
            </p>
          </div>
          <div className="features-item px-3 py-4">
            <div className="d-flex gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                <g fill="#ffffff"><path d="m230.1 108.76l-31.85-18.14c-.64-1.16-1.31-2.29-2-3.41l-.12-36A104.6 104.6 0 0 0 162 32l-32 17.89h-4L94 32a104.6 104.6 0 0 0-34.11 19.25l-.16 36c-.7 1.12-1.37 2.26-2 3.41l-31.84 18.1a99.2 99.2 0 0 0 0 38.46l31.85 18.14c.64 1.16 1.31 2.29 2 3.41l.12 36A104.6 104.6 0 0 0 94 224l32-17.87h4L162 224a104.6 104.6 0 0 0 34.08-19.25l.16-36c.7-1.12 1.37-2.26 2-3.41l31.84-18.1a99.2 99.2 0 0 0 .02-38.48M128 168a40 40 0 1 1 40-40a40 40 0 0 1-40 40" opacity=".2"/><path d="M128 80a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32m109.94-52.79a8 8 0 0 0-3.89-5.4l-29.83-17l-.12-33.62a8 8 0 0 0-2.83-6.08a111.9 111.9 0 0 0-36.72-20.67a8 8 0 0 0-6.46.59L128 41.85L97.88 25a8 8 0 0 0-6.47-.6a111.9 111.9 0 0 0-36.68 20.75a8 8 0 0 0-2.83 6.07l-.15 33.65l-29.83 17a8 8 0 0 0-3.89 5.4a106.5 106.5 0 0 0 0 41.56a8 8 0 0 0 3.89 5.4l29.83 17l.12 33.63a8 8 0 0 0 2.83 6.08a111.9 111.9 0 0 0 36.72 20.67a8 8 0 0 0 6.46-.59L128 214.15L158.12 231a7.9 7.9 0 0 0 3.9 1a8.1 8.1 0 0 0 2.57-.42a112.1 112.1 0 0 0 36.68-20.73a8 8 0 0 0 2.83-6.07l.15-33.65l29.83-17a8 8 0 0 0 3.89-5.4a106.5 106.5 0 0 0-.03-41.52m-15 34.91l-28.57 16.25a8 8 0 0 0-3 3c-.58 1-1.19 2.06-1.81 3.06a7.94 7.94 0 0 0-1.22 4.21l-.15 32.25a95.9 95.9 0 0 1-25.37 14.3L134 199.13a8 8 0 0 0-3.91-1h-3.83a8.1 8.1 0 0 0-4.1 1l-28.84 16.1A96 96 0 0 1 67.88 201l-.11-32.2a8 8 0 0 0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.1 8.1 0 0 0-3-3.06l-28.6-16.29a90.5 90.5 0 0 1 0-28.26l28.52-16.28a8 8 0 0 0 3-3c.58-1 1.19-2.06 1.81-3.06a7.94 7.94 0 0 0 1.22-4.21l.15-32.25a95.9 95.9 0 0 1 25.37-14.3L122 56.87a8 8 0 0 0 4.1 1h3.64a8 8 0 0 0 4.1-1l28.84-16.1A96 96 0 0 1 188.12 55l.11 32.2a8 8 0 0 0 1.22 4.22c.62 1 1.23 2 1.8 3.06a8.1 8.1 0 0 0 3 3.06l28.6 16.29a90.5 90.5 0 0 1 .05 28.29Z"/></g>
              </svg>
              <AnimationTitles
                  title={`Feature 2`}
                  className="text-white h4"
              />
            </div>
            <p className="gray-50 mt-3">
              Your solution for modern web experiences
            </p>
          </div>
          <div className="features-item px-3 py-4">
            <div className="d-flex gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                <g fill="#ffffff"><path d="M232 102c0 66-104 122-104 122S24 168 24 102a54 54 0 0 1 54-54c22.59 0 41.94 12.31 50 32c8.06-19.69 27.41-32 50-32a54 54 0 0 1 54 54" opacity=".2"/><path d="M178 40c-20.65 0-38.73 8.88-50 23.89C116.73 48.88 98.65 40 78 40a62.07 62.07 0 0 0-62 62c0 70 103.79 126.66 108.21 129a8 8 0 0 0 7.58 0C136.21 228.66 240 172 240 102a62.07 62.07 0 0 0-62-62m-50 174.8c-18.26-10.64-96-59.11-96-112.8a46.06 46.06 0 0 1 46-46c19.45 0 35.78 10.36 42.6 27a8 8 0 0 0 14.8 0c6.82-16.67 23.15-27 42.6-27a46.06 46.06 0 0 1 46 46c0 53.61-77.76 102.15-96 112.8"/></g>
              </svg>
              <AnimationTitles
                  title={`Feature 3`}
                  className="text-white h4"
              />
            </div>
            <p className="gray-50 mt-3">
              Your solution for modern web experiences
            </p>
          </div>
        </div>

        <Swiper
          grabCursor={true}
          loop={true}
          navigation={true}
          modules={[Navigation]}
          spaceBetween={32}
          slidesPerView={1}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            998: {
              slidesPerView: 3,
            },
          }}
          className="testimonials mb-4"
        >
          <SwiperSlide className="py-4 px-3 align-items-start flex-column">
            <AnimationTitles
              title="Bill Gates"
              className="text-white mb-4 h4"
            />
            <p className="gray-50 mb-0">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            </p>
          </SwiperSlide>
          <SwiperSlide className="py-4 px-3 align-items-start flex-column">
            <AnimationTitles
              title="Steve Jobs"
              className="text-white mb-4 h4"
            />
            <p className="gray-50 mb-0">
              Architecto ex officiis rerum voluptatibus! Aperiam!
            </p>
          </SwiperSlide>
          <SwiperSlide className="py-4 px-3 align-items-start flex-column">
            <AnimationTitles
              title="Elon Musk"
              className="text-white mb-4 h4"
            />
            <p className="gray-50 mb-0">
              Accusantium aperiam aspernatur dignissimos ducimus ea incidunt quisquam reprehenderit.
            </p>
          </SwiperSlide>
          <SwiperSlide className="py-4 px-3 align-items-start flex-column">
            <AnimationTitles
              title="Jack Ma"
              className="text-white mb-4 h4"
            />
            <p className="gray-50 mb-0">
              Animi dolores doloribus, incidunt quae quo recusandae temporibus.
            </p>
          </SwiperSlide>
        </Swiper>

        <div className="contact-form">
          <AnimationTitles
              title={`Contact Form`}
              className="title mx-auto"
          />
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="gray-50 mb-1">Name:</label>
              <input
                  type="text"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
              />
              {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
            </div>

            <div className="mb-3">
              <label className="gray-50 mb-1">Email:</label>
              <input
                  type="text"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  name="email"
                  value={form.email}
                  onChange={handleChange}
              />
              {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
            </div>

            <button type="submit" className="btn btn-primary m-0">
              Submit
            </button>
          </form>
        </div>
      </Container>
    </div>
  );
}

export default LandingPage;
