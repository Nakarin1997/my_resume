import React, { useState } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import CatDetail from './CatDetail';

const catsData = [
  {
    id: 1,
    name: 'Dota',
    breed: 'Scottish Fold',
    age: '2 ปี',
    gender: 'ชาย',
    personality: 'ขี้อ้อน ขี้รำคาญ กินเก่ง ร่าเริง ชอบเล่นกับของเล่น',
    description: 'โดต้าเป็นแมวสก็อตติชโฟลด์ ขนสีขาวเทาดำ ตาสีเหลือง มีลาย M เด่นๆ ตรงหน้าผาก เป็นแมวที่ขี้อ้อนมาก แต่บางทีก็ขี้รำคาญ กินเก่งและร่าเริง ชอบเล่นกับของเล่นทุกชนิด',
    image: '/cats/cat_dota.png',
    weight: '4.8 kg',
    color: 'ขาว-เทา-ดำ',
    eyeColor: 'เหลือง',
    favorites: ['กินขนม', 'นอนตัก', 'เล่นของเล่น', 'อาบแดด'],
  },
  {
    id: 2,
    name: 'นำโชค',
    breed: 'แมวไทย (Khao Manee)',
    age: '8 เดือน',
    gender: 'ชาย',
    personality: 'เรียบร้อย สุขุม ชอบสังเกตการณ์',
    description: 'นำโชคเป็นแมวไทยพันธุ์ขาวมณี ขนขาวล้วน ตาสีฟ้าสดใส ดูสง่างามมาก เป็นแมวที่เรียบร้อย สุขุม ชอบนั่งสังเกตการณ์รอบๆ บ้าน บางทีก็ชอบนอนตรงที่สูงๆ มองลงมาเหมือนเป็นเจ้าของบ้าน',
    image: '/cats/cat_namchok.png',
    weight: '4.6 kg',
    color: 'ขาว',
    eyeColor: 'ฟ้า',
    favorites: ['นั่งมองนอกหน้าต่าง', 'นอนที่สูง', 'ขนมแมว', 'เกาคาง'],
  },
  {
    id: 3,
    name: 'FUFU',
    breed: 'Scottish Fold x Persian',
    age: '2 ปี',
    gender: 'หญิง',
    personality: 'ช่างพูด ขี้เล่น อยากรู้อยากเห็น',
    description: 'ฟูฟูเป็นแมวสก็อตติชโฟลด์ผสมเปอร์เซีย ขนฟูสีขาวเทาลายสลิด มีลาย M ตรงหน้าผากเหมือนพี่โดต้า สวยมาก ชอบร้องเหมียวคุยกับเจ้าของตลอดเวลา เป็นแมวที่ซน ชอบสำรวจทุกซอกทุกมุมของบ้าน',
    image: '/cats/cat_fufu.png',
    weight: '3.5 kg',
    color: 'ขาว-เทาลายสลิด',
    eyeColor: 'เขียว-ทอง',
    favorites: ['ร้องเหมียว', 'สำรวจบ้าน', 'ไล่จับแมลง', 'เล่นเชือก'],
  },
];

const MyCats = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [selectedCat, setSelectedCat] = useState(null);

  return (
    <section id="mycats" className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div>
        <h2
          ref={ref}
          className={`section-title-line flex items-center text-3xl font-bold mb-12 ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="text-primary-600 dark:text-primary-400 font-mono text-2xl mr-4">
            🐱
          </span>
          My Cats
          <span className="flex-1 h-px bg-gray-200 dark:bg-[#30363d] ml-6"></span>
        </h2>

        <div className={`stagger-children grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${isVisible ? 'is-visible' : ''}`}>
          {catsData.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setSelectedCat(cat)}
              className="bg-white dark:bg-[#161b22] border border-gray-100 dark:border-transparent rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ease-in-out shadow-sm hover:-translate-y-3 hover:scale-[1.02] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_-15px_rgba(2,12,27,0.7)] group"
            >
              {/* Cat Image */}
              <div className="overflow-hidden h-[280px]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Cat Info */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-[#e6edf3] m-0">{cat.name}</h3>
                  <span className="text-xs px-3 py-1 bg-primary-600/10 dark:bg-primary-400/15 text-primary-600 dark:text-primary-400 rounded-full font-mono font-medium whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px]">
                    {cat.breed}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-[#8b949e] text-sm m-0 line-clamp-2 min-h-[40px]">
                  {cat.personality}
                </p>
                <div className="mt-5 flex gap-4 justify-between border-t border-gray-100 dark:border-[#30363d] pt-4 text-xs text-gray-500 dark:text-[#8b949e] font-mono">
                  <span>🎂 {cat.age}</span>
                  <span>⚖️ {cat.weight}</span>
                  <span>{cat.gender === 'ชาย' ? '♂️' : '♀️'} {cat.gender}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cat Detail Modal */}
      {selectedCat && (
        <CatDetail cat={selectedCat} onClose={() => setSelectedCat(null)} />
      )}
    </section>
  );
};

export default MyCats;
