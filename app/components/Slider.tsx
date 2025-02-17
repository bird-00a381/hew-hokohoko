import {Autoplay, Navigation, Pagination} from "swiper/modules";
import {Swiper, SwiperSlide} from "swiper/react";
import Image from "next/image";

export default function Slider () {
    return (
        <div>
            <div className="relative mb-[50px] w-[80%] mx-auto">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    autoplay={{delay: 3000, disableOnInteraction: false}}
                    pagination={{clickable: true}}
                    loop={true}
                    className="rounded-[20px] shadow-neumorph"
                    style={{
                        "--swiper-navigation-color": "text",
                        "--swiper-pagination-color": "#EBECF0",
                        height: "320px"
                    } as React.CSSProperties}>
                    <SwiperSlide>
                        <Image
                            src="/images/info_01.png"
                            alt="Featured item 1"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-[20px]"
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <Image
                            src="/images/info_01.png"
                            alt="Featured item 2"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-[20px]"
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <Image
                            src="/images/info_01.png"
                            alt="Featured item 3"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-[20px]"
                        />
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    );
};
