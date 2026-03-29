import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Tania Ahmed',
    role: 'Interior Designer, Dhaka',
    content: "The quality of craftsmanship from Wood Point is simply outstanding. I constantly source their furniture for my clients' homes, and the results are always breathtaking. The solid teak wood finishes are world-class.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Rafiqul Islam',
    role: 'Homeowner, Sylhet',
    content: 'We ordered a custom dining set and the entire process was seamless. The team listened to our needs, and the final piece is the centerpiece of our home. It feels incredibly sturdy and luxurious.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Sadia Rahman',
    role: 'Architect, Chittagong',
    content: "Wood Point's attention to detail sets them apart in the Bangladeshi market. Their minimalist designs perfectly balance modern aesthetics with the warmth of natural wood. Highly recommended.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  }
];

const Reviews = () => {
  return (
    <section className="py-24 bg-brand-black text-white relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center mb-4">
            <Star className="w-5 h-5 text-yellow-500 fill-current" />
            <span className="text-white font-medium uppercase tracking-wider text-sm">4.9/5 Average Rating</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Loved by Thousands
          </h2>
          <p className="text-lg text-white/60 font-sans max-w-2xl mx-auto">
            Don't just take our word for it. Hear what our satisfied customers have to say about their Wood Point experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 flex flex-col h-full relative group"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/10 group-hover:text-brand-red/30 transition-colors" />
              
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-white/80 font-serif text-lg leading-relaxed mb-8 flex-grow italic">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/20" />
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-sm text-white/50 font-sans">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;