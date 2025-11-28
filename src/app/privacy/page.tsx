export default function PrivacyPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-primary/10 py-12 sm:py-16 md:py-20">
                <div className="container px-4 sm:px-6 md:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary mb-3 sm:mb-4">
                        Privacy Policy
                    </h1>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                        Last updated: November 26, 2025
                    </p>
                </div>
            </section>

            {/* Privacy Content */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container px-4 sm:px-6 md:px-8 max-w-4xl">
                    <div className="prose prose-sm sm:prose-base max-w-none space-y-8">

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">1. Introduction</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                At DesiStore, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase from us.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">2. Information We Collect</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                We collect information that you provide directly to us, including:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li><strong>Personal Information:</strong> Name, email address, phone number, shipping address</li>
                                <li><strong>Payment Information:</strong> Credit/debit card details, UPI information (processed securely)</li>
                                <li><strong>Account Information:</strong> Username, password, purchase history</li>
                                <li><strong>Communication Data:</strong> Messages, reviews, and feedback you provide</li>
                                <li><strong>Technical Data:</strong> IP address, browser type, device information, cookies</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                We use the information we collect for the following purposes:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li>Process and fulfill your orders</li>
                                <li>Communicate with you about your orders and account</li>
                                <li>Send promotional emails and marketing communications (with your consent)</li>
                                <li>Improve our website and customer service</li>
                                <li>Prevent fraud and enhance security</li>
                                <li>Comply with legal obligations</li>
                                <li>Analyze website usage and trends</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">4. Information Sharing and Disclosure</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                We do not sell your personal information. We may share your information with:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li><strong>Service Providers:</strong> Payment processors, shipping companies, email service providers</li>
                                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                                <li><strong>Business Transfers:</strong> In connection with a merger, sale, or acquisition</li>
                                <li><strong>With Your Consent:</strong> When you explicitly agree to share information</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">5. Data Security</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">6. Cookies and Tracking Technologies</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                We use cookies and similar tracking technologies to:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li>Remember your preferences and settings</li>
                                <li>Keep you signed in to your account</li>
                                <li>Analyze website traffic and user behavior</li>
                                <li>Provide personalized content and advertisements</li>
                            </ul>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-3">
                                You can control cookies through your browser settings, but disabling cookies may affect website functionality.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">7. Your Rights and Choices</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                You have the following rights regarding your personal information:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li><strong>Access:</strong> Request a copy of your personal data</li>
                                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                                <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                                <li><strong>Data Portability:</strong> Receive your data in a portable format</li>
                                <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">8. Children's Privacy</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                Our website is not intended for children under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately, and we will take steps to delete such information.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">9. Third-Party Links</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies before providing any personal information.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">10. Data Retention</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. When we no longer need your information, we will securely delete or anonymize it.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">11. International Data Transfers</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                Your information may be transferred to and processed in countries other than India. We ensure that appropriate safeguards are in place to protect your data in accordance with this Privacy Policy and applicable laws.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">12. Changes to This Privacy Policy</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the "Last Updated" date. Your continued use of our website after changes are posted constitutes acceptance of the updated policy.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">13. Contact Us</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
                            </p>
                            <div className="p-4 bg-muted/30 rounded-lg">
                                <p className="text-sm sm:text-base text-muted-foreground">
                                    <strong>Email:</strong> privacy@desistore.com<br />
                                    <strong>Phone:</strong> +91 98765 43210<br />
                                    <strong>Address:</strong> 123 Mall Road, Civil Lines, Kanpur, Uttar Pradesh 208001, India
                                </p>
                            </div>
                        </div>

                        <div className="border-t pt-8 mt-8">
                            <p className="text-xs sm:text-sm text-muted-foreground italic">
                                By using DesiStore, you acknowledge that you have read and understood this Privacy Policy and agree to the collection, use, and disclosure of your information as described herein.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}
