import { createFileRoute } from "@tanstack/react-router"
import { GenerativeForm } from "@generative-forms/react-form"
import { useState } from "react"
import { configuration } from "@/config"

export const Route = createFileRoute("/")({ component: Home })

function Home() {
	const [isDark, setIsDark] = useState(false)

	return (
		<div className={`app-container${isDark ? " dark" : ""}`}>
			<button
				type="button"
				onClick={() => setIsDark(!isDark)}
				className="theme-toggle"
			>
				{isDark ? "Light" : "Dark"} Mode
			</button>
			<div className="form-wrapper">
				<GenerativeForm
					config={configuration}
					onStepSuccess={{
						personalInformationStep: (data) => {
							console.log("Personal Information Step Handler:", data)
							console.log(
								"emailAddress:",
								data.contactInformationGroup.emailAddress,
							)
						},
						addressInformationStep: (data) => {
							console.log("Address Information Step Handler:", data)
							console.log("city:", data.locationDetailsGroup.city)
						},
						preferencesStep: (data) => {
							console.log("Preferences Step Handler:", data)
							console.log(
								"contactMethod:",
								data.communicationSettingsGroup.contactMethod,
							)
						},
					}}
					onSubmit={(data) => {
						console.log("Final Submit:", data)
						const method =
							data.preferencesStep.communicationSettingsGroup.contactMethod
						console.log("Contact method:", method)
					}}
				/>
			</div>
		</div>
	)
}
