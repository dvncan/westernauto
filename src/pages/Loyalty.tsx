import { useState, FormEvent } from 'react';
import { Gift, Star, Crown, CheckCircle, Percent, Calendar, Mail } from 'lucide-react';

export default function Loyalty() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const rewards = [
    {
      icon: Star,
      title: 'Bronze Member',
      visits: '1-4 Visits',
      discount: '5% Off',
      perks: ['Priority scheduling', 'Email updates', 'Birthday discount'],
    },
    {
      icon: Gift,
      title: 'Silver Member',
      visits: '5-9 Visits',
      discount: '10% Off',
      perks: ['All Bronze perks', 'Free add-on service', 'Exclusive promotions'],
      featured: true,
    },
    {
      icon: Crown,
      title: 'Gold Member',
      visits: '10+ Visits',
      discount: '15% Off',
      perks: ['All Silver perks', 'VIP scheduling', 'Referral bonuses', 'Free annual detail'],
    },
  ];

  const promotions = [
    {
      title: 'New Customer Special',
      discount: '20% OFF',
      description: 'First-time customers get 20% off any full detail package',
      validUntil: 'Valid for new customers only',
    },
    {
      title: 'Monthly Special',
      discount: '$50 OFF',
      description: 'Get $50 off ceramic coating packages this month',
      validUntil: 'Limited time offer',
    },
    {
      title: 'Refer a Friend',
      discount: '$25 Each',
      description: 'You and your friend both receive $25 credit',
      validUntil: 'Ongoing promotion',
    },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitSuccess(true);
    setEmail('');
    setIsSubmitting(false);

    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-20">
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              Rewards & Promotions
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We appreciate your loyalty. Enjoy exclusive benefits and special offers designed just for you.
            </p>
          </div>

          <div className="mb-24">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Loyalty Tiers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {rewards.map((reward, index) => (
                <div
                  key={index}
                  className={`relative bg-gradient-to-br from-gray-900 to-black rounded-2xl border p-8 transform transition-all duration-300 hover:scale-105 ${
                    reward.featured
                      ? 'border-red-600 shadow-2xl shadow-red-600/30 md:-mt-4'
                      : 'border-red-600/20 hover:border-red-600/60'
                  }`}
                >
                  {reward.featured && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className="bg-gradient-to-br from-red-600 to-red-700 p-4 rounded-xl inline-block mb-4">
                      <reward.icon className="w-10 h-10 text-white" strokeWidth={2} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{reward.title}</h3>
                    <p className="text-gray-400 mb-4">{reward.visits}</p>
                    <div className="text-4xl font-bold text-red-500">{reward.discount}</div>
                  </div>

                  <ul className="space-y-3">
                    {reward.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <CheckCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-24">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Current Promotions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {promotions.map((promo, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-red-600/20 p-8 hover:border-red-600/60 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-gradient-to-br from-red-600 to-red-700 p-4 rounded-xl">
                      <Percent className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white text-center mb-2">{promo.title}</h3>
                  <div className="text-3xl font-bold text-red-500 text-center mb-4">{promo.discount}</div>
                  <p className="text-gray-300 text-center mb-4">{promo.description}</p>
                  <div className="flex items-center justify-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    {promo.validUntil}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-red-600/20 p-8 sm:p-12">
              <div className="text-center mb-8">
                <div className="bg-gradient-to-br from-red-600 to-red-700 p-4 rounded-xl inline-block mb-6">
                  <Mail className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Join Our VIP List
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  Subscribe to receive exclusive offers, early access to promotions, and special discounts delivered straight to your inbox.
                </p>
              </div>

              {submitSuccess && (
                <div className="mb-6 bg-green-500/10 border border-green-500/50 rounded-lg p-4 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-green-500 font-semibold">Successfully subscribed!</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-black/50 border border-red-600/20 rounded-lg px-6 py-4 text-white focus:outline-none focus:border-red-600 transition-colors"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-red-600/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>

              <p className="text-gray-400 text-sm text-center mt-4">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-red-600/10 to-red-700/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Questions About Our Rewards?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Contact us to learn more about our loyalty program and current promotions
            </p>
            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-10 py-5 rounded-lg text-xl font-semibold hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-600/50"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
