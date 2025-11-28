export default function TermsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-primary/10 py-12 sm:py-16 md:py-20">
                <div className="container px-4 sm:px-6 md:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary mb-3 sm:mb-4">
                        Terms and Conditions
                    </h1>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                        Last updated: November 26, 2025
                    </p>
                </div>
            </section>

            {/* Terms Content */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container px-4 sm:px-6 md:px-8 max-w-4xl">
                    <div className="prose prose-sm sm:prose-base max-w-none space-y-8">

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">1. Introduction</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                Welcome to DesiStore. These Terms and Conditions govern your use of our website and services. By accessing or using our website, you agree to be bound by these terms. If you do not agree with any part of these terms, please do not use our website.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">2. Use of Website</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                You agree to use our website only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the website. Prohibited behavior includes:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li>Harassing or causing distress to any other user</li>
                                <li>Transmitting obscene or offensive content</li>
                                <li>Disrupting the normal flow of dialogue within our website</li>
                                <li>Using the website for fraudulent purposes</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">3. Product Information</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                We strive to provide accurate product descriptions and pricing. However, we do not warrant that product descriptions, pricing, or other content on our website is accurate, complete, reliable, current, or error-free. We reserve the right to correct any errors, inaccuracies, or omissions and to change or update information at any time without prior notice.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">4. Orders and Payment</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                By placing an order, you are making an offer to purchase products. All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason.
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li>Payment must be made at the time of order placement</li>
                                <li>We accept UPI, Credit/Debit Cards, and Cash on Delivery</li>
                                <li>All prices are in Indian Rupees (₹) and include applicable taxes</li>
                                <li>We reserve the right to change prices without prior notice</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">5. Shipping and Delivery</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                We aim to deliver products within the estimated delivery time. However, delivery times are estimates and not guaranteed. We are not liable for any delays in delivery caused by circumstances beyond our control. Free shipping is available on orders above a certain amount as specified on our website.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">6. Returns and Refunds</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                                We want you to be completely satisfied with your purchase. Our return policy includes:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground ml-4">
                                <li>Products can be returned within 7 days of delivery</li>
                                <li>Items must be unused and in original packaging</li>
                                <li>Refunds will be processed within 7-10 business days</li>
                                <li>Certain items may not be eligible for return (e.g., personal care items)</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">7. User Accounts</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                When you create an account with us, you are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account. We reserve the right to suspend or terminate accounts that violate these terms.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">8. Intellectual Property</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                All content on this website, including text, graphics, logos, images, and software, is the property of DesiStore or its content suppliers and is protected by Indian and international copyright laws. You may not reproduce, distribute, or create derivative works from our content without express written permission.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">9. Privacy Policy</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your personal information. By using our website, you consent to our Privacy Policy.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">10. Limitation of Liability</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                To the fullest extent permitted by law, DesiStore shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of the website or products purchased through the website.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">11. Governing Law</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Kanpur, India.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">12. Changes to Terms</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on the website. Your continued use of the website after changes are posted constitutes your acceptance of the modified terms.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold mb-4">13. Contact Information</h2>
                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                If you have any questions about these Terms and Conditions, please contact us at:
                            </p>
                            <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                                <p className="text-sm sm:text-base text-muted-foreground">
                                    <strong>Email:</strong> support@desistore.com<br />
                                    <strong>Phone:</strong> +91 98765 43210<br />
                                    <strong>Address:</strong> 123 Mall Road, Civil Lines, Kanpur, Uttar Pradesh 208001, India
                                </p>
                            </div>
                        </div>

                        <div className="border-t pt-8 mt-8">
                            <p className="text-xs sm:text-sm text-muted-foreground italic">
                                By using DesiStore, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}
