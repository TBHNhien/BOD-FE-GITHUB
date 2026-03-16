'use client'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const OriginOfDream = () => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [step, setStep] = useState(1)
  const [locked, setLocked] = useState(false)
  const lastScroll = useRef(0)
  const lastAnimation = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current || locked) 
        return
      const rect = ref.current.getBoundingClientRect()
      const scrollY = window.scrollY

      const direction = scrollY > lastScroll.current ? 'down' : 'up'
      lastScroll.current = scrollY

      const viewportHeight = window.innerHeight
      const triggerPoint = viewportHeight * 0.1

      if (rect.top < triggerPoint && rect.bottom > triggerPoint) {
        if (direction === 'down' && step === 1) {
          runAnimation(2)
        }
        if (direction === 'up' && step === 2) {
          runAnimation(1)
        }
      }
    }
    const runAnimation = (nextStep:number) => {
      const now = Date.now()
      if (now - lastAnimation.current < 700) 
        return
      lastAnimation.current = now

      setLocked(true)
      document.body.style.overflow = 'hidden'

      setStep(nextStep)

      setTimeout(() => {
        document.body.style.overflow = ''
        setLocked(false)
      }, 700)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [locked])

  return (
    <div
      ref={ref}
      className="h-[900px] w-full relative bg-white flex justify-center overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      >
        <source src={appVideo.SkyVideo} type="video/mp4" />
      </video>

      <AnimatePresence mode='wait'>
        {step === 1 && (
          <motion.div
            key="box1"
            initial={{ opacity: 0, y: -120 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -120 }}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 20,
              mass: 1
            }}
            className="absolute top-0 mt-10 flex flex-col gap-8 bg-white p-8 rounded-2xl w-[900px]"
          >
            <div className="w-[529px] border-b-[8px] border-[#028139] inline-block">
              <h2 className="text-[48px] font-bold bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent">
                Khởi nguồn của giấc mơ
              </h2>
            </div>
            <div className='w-full h-[216px] flex flex-col justify-between gap-8'>
              <p className='text-sm font-normal text-[#0F172A]'>Mebi Farm được hình thành từ giấc mơ mang đến thực phẩm sạch, chất lượng cao cho người Việt. Chúng tôi chọn bắt đầu với gà đẻ trứng – một thực phẩm hoàn chỉnh, dinh dưỡng và phù hợp với mọi đối tượng. Xuất phát từ trăn trở: Tại sao những gì tốt nhất luôn dành để xuất khẩu, còn người Việt – nhất là người thu nhập thấp – lại ít có cơ hội tiếp cận? Mebi Farm ra đời để thay đổi điều đó, với khát vọng xây dựng một nền nông nghiệp tử tế, vì sức khỏe cộng đồng.</p>
              <p className='text-sm font-normal text-[#0F172A]'>Dựa trên hơn 21 năm kinh nghiệm trong lĩnh vực thuốc thú y và thủy sản, Công ty TNHH Sản xuất và Thương mại Mebipha đã chính thức khởi động dự án Mebi Farm vào ngày 08/03/2017. Nông trại được xây dựng theo mô hình nông trại đô thị sinh thái hiện đại, áp dụng tiêu chuẩn Nhật Bản và quy trình chăn nuôi khép kín, tạo nên chuỗi giá trị hoàn chỉnh cho sản phẩm trứng Pinky Egg chuẩn 5.0 - sạch, an toàn và đầy tâm huyết.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step === 2 && (
          <motion.div
            key="box2"
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 120 }}
            transition={{
              type: "spring",
              stiffness: 70,
              damping: 20,
              mass: 1
            }}
            className="absolute top-0 mt-10 flex flex-col gap-8 w-[1200px] bg-white p-8 rounded-2xl"
          >
            <div className="w-[460px] border-b-[8px] border-[#028139] inline-block">
              <h2 className="text-[48px] font-bold bg-gradient-to-b from-[#028037] to-[#029741] bg-clip-text text-transparent">
                Tầm nhìn & Sứ mệnh
              </h2>
            </div>

            <div className="w-full flex gap-8">
              <div className="w-[68.5%] flex flex-col gap-10">
                <div>
                  <h3 className="text-lg font-bold">TẦM NHÌN</h3>
                  <p className='text-sm font-normal text-[#0F172A]'>Phát triển Mebifarm thành nhà sản xuất thực phẩm bổ dưỡng và an toàn thông qua nông nghiệp ứng dụng công nghệ cao.</p>
                </div>

                <div>
                  <h3 className="text-lg font-bold">SỨ MỆNH</h3>
                  <ul className='list-disc pl-6'>
                    <li>Bằng thiết bị công nghệ tiên tiến và hệ thống sản xuất tự động hóa được quản lý bằng phần mềm quản lý trang trại chuyên dụng, đội ngũ nhân viên chuyên nghiệp của Mebifarm cam kết tạo ra nguồn thực phẩm chất lượng cao, cung cấp cho người tiêu dùng Việt Nam và hướng đến xuất khẩu trong điều kiện được kiểm soát nghiêm ngặt đến từng chi tiết.</li>
                    <li>Doanh nghiệp thiết lập và thường xuyên cải thiện quy trình sản xuất thân thiện môi trường làm nền tảng cho sự phát triển bền vững. Ưu tiên của chúng tôi là cống hiến nguồn thực phẩm bổ dưỡng và an toàn vì một cộng đồng khỏe mạnh và hạnh phúc.</li>
                  </ul>
                </div>
              </div>

              <div className='w-[39.5%] p-8 h-[280px] flex flex-col justify-between rounded-2xl bg-[#EEFCF3] border border-[#028037]'>
                <div className='flex flex-col'>
                  <h3 className='text-lg font-bold text-[#0F172A]'>GIÁ TRỊ CỐT LÕI</h3>
                  <p className='text-sm font-normal text-[#0F172A]'>Mebifarm theo đuổi các chiến lược phát triển bền vững, như tuân thủ pháp luật, bảo tồn môi trường, trách nhiệm xã hội, quản lý minh bạch và cân bằng lợi ích của các bên liên quan.</p>
                </div>
                <div className='flex flex-col'>
                  <h3 className='text-lg font-bold text-[#0F172A]'>MỤC TIÊU</h3>
                  <p className='text-sm font-normal text-[#0F172A]'>Mebi Farm đạt sản lượng <strong>375.000.000 quả trứng chất lượng cao / năm, vào 31/12/2030.</strong></p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div
        className="w-full absolute bottom-0 h-[344px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${appImages.homeMebifarm.src})`
        }}
      />
    </div>
  )
}

export default OriginOfDream