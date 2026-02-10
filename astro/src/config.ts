import { defineGenerativeFormConfig } from "@generative-forms/react-form";

export const configuration = defineGenerativeFormConfig({
	type: "formConfiguration",
	displayName: "Three Step Registration Form",
	id: "a3d8b6fe-1f91-4e0a-bf7b-e0341a332776",
	steps: [
		{
			type: "step",
			displayName: "Step 1 - Personal",
			stepperLabel: "Personal",
			title: "Personal Information",
			key: "personalInformationStep",
			groups: [
				{
					type: "group",
					displayName: "Personal Details",
					title: "Personal Details",
					description: "",
					key: "personalDetailsGroup",
					inputs: [
						{
							displayName: "First Name",
							label: "First Name",
							key: "firstName",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "Enter your first name",
							validation: {
								required: {
									value: true,
									message: "Please fill this out",
								},
								minLength: {
									value: 2,
									message: "Must be at least 2 characters",
								},
								maxLength: {
									value: 50,
									message: "Must be no more than 50 characters",
								},
							},
						},
						{
							displayName: "Last Name",
							label: "Last Name",
							key: "lastName",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "Enter your last name",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
								minLength: {
									value: 2,
									message: "Must be at least 2 characters",
								},
								maxLength: {
									value: 50,
									message: "Must be no more than 50 characters",
								},
							},
						},
					],
				},
				{
					type: "group",
					displayName: "Contact Information",
					title: "Contact Information",
					description: "",
					key: "contactInformationGroup",
					inputs: [
						{
							displayName: "Email Address",
							label: "Email Address",
							key: "emailAddress",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "name@example.com",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
								pattern: {
									value: "^[\\w.!#$%&'*+/=?^_`{|}~-]+@[\\w-]+(\\.[\\w-]+)+$",
									message: "Enter a valid email address",
								},
							},
						},
						{
							displayName: "Phone Number",
							label: "Phone Number",
							key: "phoneNumber",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "+1 555 123 4567",
							validation: {
								pattern: {
									value: "^[0-9()+\\-\\s]{7,20}$",
									message: "Use digits, spaces, or +()- characters",
								},
							},
						},
						{
							displayName: "Subscribe to Newsletter",
							label: "Would you like to subscribe to our newsletter?",
							key: "newsletterSubscription",
							description:
								"Receive monthly updates about our products and services",
							type: "radio",
							options: [
								{
									type: "selectOption",
									value: "yes",
									label: "Yes, keep me updated",
								},
								{
									type: "selectOption",
									value: "no",
									label: "No, thank you",
								},
							],
							defaultValue: "no",
							validation: {
								required: {
									value: true,
									message: "Please select an option",
								},
							},
						},
						{
							displayName: "Marketing Opt-in",
							label: [
								{
									type: "text",
									content: "I agree to receive marketing emails",
								},
							],
							key: "marketingOptIn",
							description: "You can unsubscribe at any time",
							type: "checkbox",
							validation: {
								required: {
									value: true,
									message: "You must agree to receive marketing emails",
								},
							},
						},
						{
							displayName: "Terms and Conditions",
							label: [
								{
									type: "text",
									content: "I have read and agree to the ",
								},
								{
									type: "link",
									content: "Privacy Policy",
									url: "/privacy",
								},
								{
									type: "text",
									content: " and ",
								},
								{
									type: "link",
									content: "Terms of Service",
									url: "/terms",
								},
							],
							key: "termsAndConditions",
							description:
								"You must agree to our terms and conditions to proceed",
							type: "switch",
							validation: {
								required: {
									value: true,
									message: "You must agree to the terms and conditions",
								},
							},
						},
					],
				},
			],
		},
		{
			type: "step",
			displayName: "Step 2 - Address",
			stepperLabel: "Address",
			title: "Address Information",
			key: "addressInformationStep",
			groups: [
				{
					type: "group",
					displayName: "Location Details",
					title: "Location Details",
					description: "",
					key: "locationDetailsGroup",
					inputs: [
						{
							displayName: "Street Address",
							label: "Street Address",
							key: "streetAddress",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "123 Main St",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
								minLength: {
									value: 5,
									message: "Must be at least 5 characters",
								},
								maxLength: {
									value: 100,
									message: "Must be no more than 100 characters",
								},
							},
						},
						{
							displayName: "City",
							label: "City",
							key: "city",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "Enter your city",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
								minLength: {
									value: 2,
									message: "Must be at least 2 characters",
								},
								maxLength: {
									value: 50,
									message: "Must be no more than 50 characters",
								},
							},
						},
					],
				},
				{
					type: "group",
					displayName: "Region & Postal",
					title: "Region & Postal",
					description: "",
					key: "regionPostalGroup",
					inputs: [
						{
							displayName: "State / Province",
							label: "State / Province",
							key: "stateProvince",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "Enter state or province",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
								minLength: {
									value: 2,
									message: "Must be at least 2 characters",
								},
								maxLength: {
									value: 50,
									message: "Must be no more than 50 characters",
								},
							},
						},
						{
							displayName: "Postal Code",
							label: "Postal Code",
							key: "postalCode",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "e.g., 90210",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
								pattern: {
									value: "^[A-Za-z0-9\\-\\s]{3,12}$",
									message: "Enter a valid postal code",
								},
							},
						},
					],
				},
			],
		},
		{
			type: "step",
			displayName: "Step 3 - Preferences",
			stepperLabel: "Preferences",
			title: "Preferences",
			key: "preferencesStep",
			groups: [
				{
					type: "group",
					displayName: "Professional Details",
					title: "Professional Details",
					description: "",
					key: "professionalDetailsGroup",
					inputs: [
						{
							displayName: "Job Title",
							label: "Job Title",
							key: "jobTitle",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "e.g., Product Manager",
							validation: {
								maxLength: {
									value: 75,
									message: "Must be no more than 75 characters",
								},
							},
						},
						{
							displayName: "Department",
							label: "Department",
							key: "departmentName",
							description: "",
							type: "text",
							fieldType: "text",
							placeholder: "e.g., Marketing",
							validation: {
								maxLength: {
									value: 75,
									message: "Must be no more than 75 characters",
								},
							},
						},
						{
							displayName: "Short Bio",
							label: "Short Bio",
							key: "shortBio",
							description: "Tell us a bit about yourself",
							type: "textarea",
							placeholder: "Write a few sentences about your background...",
							rows: 4,
							validation: {
								maxLength: {
									value: 500,
									message: "Must be no more than 500 characters",
								},
							},
						},
						{
							displayName: "Years of Experience",
							label: "Years of Experience",
							key: "yearsOfExperience",
							description: "",
							type: "number",
							variant: "integer",
							formatError: "Please enter a whole number",
							placeholder: "e.g., 1",
							validation: {
								min: {
									value: 0,
									message: "Must be at least 0",
								},
								max: {
									value: 50,
									message: "Must be no more than 50",
								},
							},
						},
					],
				},
				{
					type: "group",
					displayName: "Communication Settings",
					title: "Communication Settings",
					description: "",
					key: "communicationSettingsGroup",
					inputs: [
						{
							displayName: "Preferred Contact Method of User",
							label: "Preferred Contact Method",
							key: "contactMethod",
							description: "",
							type: "select",
							options: [
								{
									type: "selectOption",
									value: "email",
									label: "Email",
								},
								{
									type: "selectOption",
									value: "phone",
									label: "Phone",
								},
								{
									type: "selectOption",
									value: "sms",
									label: "SMS/Text",
								},
							],
							placeholder: "Select a contact method",
							validation: {
								required: {
									value: true,
									message: "This field is required",
								},
							},
						},
						{
							displayName: "Newsletter Frequency",
							label: "Newsletter Frequency",
							key: "newsletterFrequency",
							description: "",
							type: "select",
							options: [
								{
									type: "selectOption",
									value: "weekly",
									label: "Weekly",
								},
								{
									type: "selectOption",
									value: "biweekly",
									label: "Every Two Weeks",
								},
								{
									type: "selectOption",
									value: "monthly",
									label: "Monthly",
								},
							],
							placeholder: "Choose how often to receive updates",
							validation: {},
						},
					],
				},
			],
		},
	],
	columns: 2,
	labels: {
		submit: "Submit",
		next: "Next",
		back: "Back",
		submitting: "...",
	},
});
