import { appImages } from '@/constants/appInfo'
import { motion, Variants } from "framer-motion"
import Image from 'next/image'
import React from 'react'


const titleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3
    }
  }
}

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.96,
    filter: "blur(6px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

const MebiEgg = () => {
    return (
        <div 
            className='w-full py-10 h-[2000px] bg-cover bg-center bg-white'
            style={{
                backgroundImage: `url(${appImages.backGround5.src})`
            }}
        >   
            <div className='w-[1200px] flex flex-col mx-auto h-full'>
                <motion.div
                    variants={titleVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col items-center justify-center"
                >
                    <h3 className="bg-gradient-to-b from-[#FF804D] to-[#FF4900] bg-clip-text text-transparent font-[900] text-[72px] uppercase">
                        Sản phẩm trứng mebi egg 5.0
                    </h3>

                    <p className="text-[#028D3E] text-[40px] mb-3 font-bold">
                        Trứng Mebi Egg chuẩn 5.0 được hiểu qua ba khía cạnh
                    </p>
                </motion.div>
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-120px" }}
                    className='flex flex-col gap-8 justify-between'
                >
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex gap-3'
                    >
                        <div className='w-[58.7%] h-full flex items-center justify-start'>
                            <div className='p-8 w-[657px] shadow-sm flex flex-col bg-white rounded-2xl'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] rounded-2xl bg-clip-text text-transparent font-[900] text-[32px] uppercase'>về thực phẩm</h3>
                                <div className='flex flex-col mt-2'>
                                    <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>Trứng tươi nhất</h3>
                                    <p className='text-base font-normal text-[#0F172A]'>Quy trình xử lý và đóng gói ngay trong ngày gà đẻ đảm bảo độ tươi ngon tối đa.</p>
                                </div>
                                <div className='flex flex-col'>
                                    <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>An toàn và minh bạch</h3>
                                    <p className='text-base font-normal text-[#0F172A]'>Truy xuất nguồn gốc GAP - Mỗi quả trứng được kiểm soát chặt chẽ từ nguồn gốc đến tay người tiêu dùng; không tồn dư kháng sinh, không sử dụng chất cấm hay hoocmon tăng trưởng.</p>
                                </div>
                            </div>
                        </div>
                        <div className='w-[42.3%] h-full ml-3'>
                            <Image 
                                src={appImages.eggFood}
                                alt='egg-food'
                                className='object-contain'
                            />
                        </div>
                    </motion.div>
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex gap-3'
                    >
                        <div className='w-[42.3%] h-full ml-3'>
                            <Image 
                                src={appImages.aboutLabor}
                                alt='egg-food'
                                className='object-contain'
                            />
                        </div>
                        <div className='w-[58.7%] h-full flex items-center justify-start'>
                            <div className='p-8 shadow-sm flex flex-col bg-white rounded-2xl'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] rounded-2xl bg-clip-text text-transparent font-[900] text-[32px] uppercase'>
                                    về người lao động
                                </h3>
                                <div className='flex flex-col gap-5'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>vỚI MÔI TRƯỜNG</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Chúng tôi xây dựng mô hình chăn nuôi thân thiện, áp dụng công nghệ sạch, giảm thiểu tác động và bảo vệ hệ sinh thái xung quanh.</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>vỚI NGƯỜI LAO ĐỘNG</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Mebi Farm ưu tiên tuyển dụng lao động địa phương, tạo việc làm ổn định, đảm bảo quyền lợi và chính sách theo quy định, đồng thời góp phần thúc đẩy phát triển kinh tế vùng.</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>vỚI NGƯỜI TIÊU DÙNG</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Chúng tôi mang đến trứng sạch, giàu dinh dưỡng, đạt tiêu chuẩn xuất khẩu nhưng được phân phối với giá cả hợp lý, giúp người Việt dễ dàng tiếp cận thực phẩm chất lượng cao.</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>vỚI NGƯỜI LAO ĐỘNG</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Mebi Farm phát triển bền vững, minh bạch tài chính và tối ưu hiệu quả hoạt động, mang lại giá trị lợi nhuận ổn định và lâu dài cho cổ đông, đồng thời gia tăng giá trị thương hiệu trên thị trường.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div 
                        variants={itemVariants}
                        className='w-full flex gap-3'
                    >
                        <div className='w-[58.7%] h-full flex items-center justify-start'>
                            <div className='p-8 shadow-sm flex flex-col bg-white rounded-2xl'>
                                <h3 className='bg-gradient-to-b from-[#FF804D] to-[#FF4900] rounded-2xl bg-clip-text text-transparent font-[900] text-[32px] uppercase'>
                                    về khoa học
                                </h3>
                                <div className='flex flex-col gap-5'>
                                    <div className='flex flex-col mt-2'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>Ứng dụng công nghệ tiên tiến</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Tích hợp CNTT trong quản lý chăn nuôi, giám sát sản xuất và kiểm soát chất lượng tự động, chính xác..</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>An toàn vệ sinh dịch tễ và sinh học</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Quy trình sản xuất được kiểm soát nghiêm ngặt, đảm bảo an toàn cho người lao động, vật nuôi và người tiêu dùng.</p>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h3 className='text-[#028D3E] text-2xl font-[800] uppercase'>Kiểm soát dinh dưỡng</h3>
                                        <p className='text-base font-normal text-[#0F172A]'>Giám sát từ đầu vào đến sản phẩm cuối cùng, đảm bảo mỗi quả trứng chứa đựng giá trị dinh dưỡng cao.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='w-[42.3%] h-full ml-3'>
                            <Image 
                                src={appImages.aboutScience}
                                alt='egg-food'
                                className='object-contain'
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default MebiEgg