'use client';
import React, { useState, useEffect } from 'react';
import { SpamFields, useSpamProtection } from '../../../components/SpamProtection';

export default function Blogform() {
	const { captchaRef, honeypot, setHoneypot, getCaptchaToken, resetCaptcha } = useSpamProtection();
	const [captchaError, setCaptchaError] = useState('');
	const [formData, setFormData
		] = useState({
		pageurl: '',
		pageip: '',
		name: '',
		email: '',
		phone: '',
		boothsize: '',
		yourcountry: '',
		information: '',
		uploadfile: []
	});

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [message, setMessage] = useState('');

	// Auto-fill page URL and IP
	useEffect(() => {
		setFormData((prev) => ({
			...prev,
			pageurl: window.location.href,
		}));

		// Optional: Fetch IP address
		fetch('https://api64.ipify.org?format=json')
			.then(res => res.json())
			.then(data => {
				setFormData(prev => ({
					...prev,
					pageip: data.ip
				}));
			})
			.catch(err => console.error('Failed to get IP:', err));
	}, []);

	// Handle input change
	const handleChange = (e) => {
		const { name, value, type, files } = e.target;

		if (type === 'file') {
			setFormData({ ...formData, [name]: files });
		} else {
			setFormData({ ...formData, [name]: value });
		}
	};

	// Handle form submit
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (honeypot) return;

		const captchaToken = getCaptchaToken();
		if (!captchaToken) {
			setCaptchaError('Please complete the captcha verification.');
			return;
		}
		setCaptchaError('');

		const submitData = new FormData();
		for (let key in formData) {
			if (key === 'uploadfile') {
				for (let i = 0; i < formData.uploadfile.length; i++) {
					submitData.append('uploadfile[]', formData.uploadfile[i]);
				}
			} else {
				submitData.append(key, formData[key]);
			}
		}
		submitData.append('honeypot', honeypot);
		submitData.append('g-recaptcha-response', captchaToken);

		setIsSubmitting(true);
		setMessage('');

		try {
			const response = await fetch('https://radonllcapi.mobel.us/public/api/save-blogform', {
				method: 'POST',
				body: submitData,
			});

			const result = await response.json();

			if (response.ok) {
				
				window.location.href = '/thank-you/';
			} else {
				resetCaptcha();
				setMessage(result.message || 'Something went wrong.');
			}
		} catch (error) {
			console.error('Submit error:', error);
			resetCaptcha();
			setMessage('Failed to submit form.');
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="forminfo">
			<div className="title text-center">Get Booth Quotation</div>

			{message && <p className="text-center">{message}</p>}

			<form onSubmit={handleSubmit} className="validate-form">
				<input type="hidden" name="pageurl" value={formData.pageurl} />
				<input type="hidden" name="pageip" value={formData.pageip} />

				<input type="text" name="name" placeholder="Your Name*" required value={formData.name} onChange={handleChange} />
				<input type="text" name="email" placeholder="Email ID*" required value={formData.email} onChange={handleChange} />

				<div className="phone-input-container">
					<input type="text" name="phone" id="phone" placeholder="Phone Number*" required value={formData.phone} onChange={handleChange} />
				</div>

				<input type="text" name="boothsize" placeholder="Booth Size*" required value={formData.boothsize} onChange={handleChange} />
				<input type="file" name="uploadfile" multiple onChange={handleChange} />
				<input type="text" name="yourcountry" placeholder="Your Country" required value={formData.yourcountry} onChange={handleChange} />
				<textarea name="information" rows="3" placeholder="Additional Information" value={formData.information} onChange={handleChange}></textarea>

				<SpamFields
					captchaRef={captchaRef}
					honeypot={honeypot}
					setHoneypot={setHoneypot}
					error={captchaError}
				/>

				<div className="text-center">
					<input type="submit" value={isSubmitting ? 'Submitting...' : 'Submit Enquiry'} disabled={isSubmitting} />
				</div>
			</form>
		</div>
	);
}
