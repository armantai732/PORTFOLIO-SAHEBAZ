
import React from 'react';

const PrivacyPolicy = () => {
  return (
    <section className="min-h-screen bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-black text-gray-950">
          Privacy Policy
        </h1>

        <p className="mt-4 text-gray-600">
          Your privacy is important to Sahebaz Editz.
        </p>

        <div className="mt-10 space-y-7 text-gray-700">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              We may collect your name, email address and
              project details when you contact us.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              Your information is used to respond to
              inquiries and provide video editing services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              3. Data Protection
            </h2>
            <p className="mt-2">
              We take reasonable steps to protect the
              information shared with us.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              4. Contact
            </h2>
            <p className="mt-2">
              Email: sahebazeditz@gmail.com
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
