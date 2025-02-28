import {Autoplay, Navigation, Pagination} from "swiper/modules";
import {Swiper, SwiperSlide} from "swiper/react";
import Image from "next/image";

export default function Slider() {
    return (
        <div>
            <div className="relative mb-5 md:mb-[50px] md:w-[80%] mx-auto">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    autoplay={{delay: 3000, disableOnInteraction: false}}
                    pagination={{clickable: true}}
                    loop={true}
                    className="rounded-[20px] shadow-neumorph h-[160px] md:h-[320px]"
                    style={{
                        "--swiper-navigation-color": "text",
                        "--swiper-pagination-color": "#EBECF0"
                    } as React.CSSProperties}>
                    <SwiperSlide>
                        <Image
                            src="/images/info_02.png"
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
                    {/*<SwiperSlide>*/}
                    {/*    <Image*/}
                    {/*        src="/images/info_01.png"*/}
                    {/*        alt="Featured item 3"*/}
                    {/*        layout="fill"*/}
                    {/*        objectFit="cover"*/}
                    {/*        className="rounded-[20px]"*/}
                    {/*    />*/}
                    {/*</SwiperSlide>*/}
                </Swiper>
            </div>
        </div>
    );
};
