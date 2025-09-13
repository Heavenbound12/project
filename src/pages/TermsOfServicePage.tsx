import React from 'react';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
      <div className="prose prose-lg text-gray-700 space-y-6">
        <p className="text-sm text-gray-500 mb-8">Last updated: January 7, 2025</p>
        
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
          <p>
            By accessing and using the Luxury by Lydia website, you accept and agree to be bound by the terms 
            and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Products and Services</h2>
          <p>
            Luxury by Lydia offers premium footwear and accessories. All products are subject to availability. 
            We reserve the right to discontinue any product at any time without notice.
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-4">
            <li>Product descriptions and images are for informational purposes</li>
            <li>Colors may vary slightly due to monitor settings</li>
            <li>We strive for accuracy but cannot guarantee all details are error-free</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Ordering and Payment</h2>
          <h3 className="text-xl font-medium text-gray-800 mb-2">Order Acceptance</h3>
          <p>
            All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order 
            for any reason, including but not limited to product availability, errors in product information, or 
            suspected fraudulent activity.
          </p>
          
          <h3 className="text-xl font-medium text-gray-800 mb-2 mt-4">Pricing</h3>
          <p>
            All prices are listed in Nigerian Naira (₦) and are subject to change without notice. 
            The price charged will be the price in effect at the time of order placement.
          </p>
          
          <h3 className="text-xl font-medium text-gray-800 mb-2 mt-4">Payment</h3>
          <p>
            Payment is required at the time of order placement. We accept various payment methods as displayed 
            during checkout. All payments are processed securely through third-party payment processors.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping and Delivery</h2>
          <p>
            <strong>Lagos Delivery Only:</strong> We currently only deliver within Lagos, Nigeria.
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-4">
            <li>Delivery times are estimates and not guaranteed</li>
            <li>Shipping costs will be calculated at checkout</li>
            <li>Free shipping may be available for orders over certain amounts</li>
            <li>Risk of loss passes to you upon delivery</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Returns and Exchanges</h2>
          <p>
            We want you to be completely satisfied with your purchase. Our return policy includes:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Returns accepted within 14 days of delivery</li>
            <li>Items must be in original condition with tags attached</li>
            <li>Customer is responsible for return shipping costs unless item is defective</li>
            <li>Refunds will be processed to the original payment method</li>
            <li>Custom or personalized items may not be returnable</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">User Accounts</h2>
          <p>
            When you create an account with us, you must provide accurate and complete information. 
            You are responsible for:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
          <p>
            All content on this website, including but not limited to text, graphics, logos, images, and software, 
            is the property of Luxury by Lydia and is protected by copyright and other intellectual property laws.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
          <p>
            Luxury by Lydia shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
            including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
          <p>
            These Terms of Service are governed by and construed in accordance with the laws of Nigeria. 
            Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Lagos, Nigeria.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. 
            Your continued use of the website after changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
          <p>
            If you have any questions about these Terms of Service, please contact us:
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

export default TermsOfServicePage;