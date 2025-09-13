import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-lg text-gray-700 space-y-6">
        <p className="text-sm text-gray-500 mb-8">Last updated: January 7, 2025</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Introduction</h2>
          <p>
            At Luxury by Lydia, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
            or make purchases from us.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
          <h3 className="text-xl font-medium text-gray-800 mb-2">Personal Information</h3>
          <p>We may collect the following personal information:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name and contact information (email address, phone number)</li>
            <li>Billing and shipping addresses</li>
            <li>Payment information (processed securely through third-party providers)</li>
            <li>Account credentials (username, password)</li>
            <li>Purchase history and preferences</li>
          </ul>
          
          <h3 className="text-xl font-medium text-gray-800 mb-2 mt-4">Automatically Collected Information</h3>
          <p>We may automatically collect:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>IP address and browser information</li>
            <li>Device information and operating system</li>
            <li>Website usage data and analytics</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your purchases</li>
            <li>Provide customer support</li>
            <li>Improve our products and services</li>
            <li>Send promotional communications (with your consent)</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share your information with:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Service providers who assist in our operations (payment processors, shipping companies)</li>
            <li>Legal authorities when required by law</li>
            <li>Business partners with your explicit consent</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information against unauthorized access, 
            alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Opt-out of marketing communications</li>
            <li>Data portability</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mt-4">
            <p><strong>Email:</strong> Itunubamisile87@gmail.com</p>
            <p><strong>Phone:</strong> 0807-609-9777</p>
            <p><strong>Address:</strong> 21, Dosunmu Street, Haruna off College Road, Ogba, Lagos</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;