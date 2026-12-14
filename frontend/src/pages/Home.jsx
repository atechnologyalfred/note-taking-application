import { motion } from 'motion/react';
function Home() {
    return (
        <div data-theme="dracula">
            <motion.div className="flex justify-center p-4 items-center
            "
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
            transition={{duration: 1 }}>
                <h1 className="max-w-3xl py-8 px-12 text-gray-100  text-center 
          uppercase mt-12  ring-8 rounded-lg ring-gray-50 tracking-widest text-5xl">
                    Save all the new skills and task you learnt at work
                </h1>
            </motion.div>
            <div className="flex flex-col gap-10 mt-12 items-center 
            justify-center w-full ">

                <motion.h2 className=" uppercase text-xl text-green-500
                 rounded-lg px-8 py-4"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >Steps</motion.h2>

            </div>
        </div>
    )
}

export default Home