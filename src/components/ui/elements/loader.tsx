import {motion, AnimatePresence} from 'framer-motion';
import Image from 'next/image';
import logo from 'public/logo.png';

export default function Loader({size = 400}: {size?: number}) {
    return (
        <AnimatePresence>
            <motion.div
                key="loader"
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 0.3}}
                className="flex items-center justify-center bg-[#EFF4F2] w-full h-full z-50">
                <Image
                    className="animate-pulse"
                    src={logo}
                    width={size}
                    height={size}
                    alt="Загрузка"
                    priority
                    quality={100}
                />
            </motion.div>
        </AnimatePresence>
    );
}
