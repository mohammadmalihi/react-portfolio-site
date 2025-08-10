import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Col, Row } from "../../../../components/gridLayout/gridLayout";
import IconText from "../../../../components/icon/icons";
import Banner from "../../../../components//banner/banner";
import Button from "../../../../components/btn/button";
import HorizontalImageSlider, {
  SliderRef,
} from "../../../../components/horizontalImageScroll/horizontalImageSlider";
import Divider from "../../../../components/divider/divider";
import Box from "../../../../components/box/box";
import Accordion from "../../../../components/accordin/accordin";
import Text from "../../../../components/text/text";
import stylesText from "../../../../components/text/text.module.scss";
import ServiceSearch from "../../../../components/servicesSearch/serviceSearch";
import Slider from "../../../../components/slider/slider";
import Loading from "../../../../components/loading/loading";
import Header from "../header/header";

import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { IoMusicalNotes } from "react-icons/io5";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { HiViewGrid } from "react-icons/hi";
import { FaArrowLeftLong } from "react-icons/fa6";
import { CiCalendar } from "react-icons/ci";
import { FaRegCommentAlt } from "react-icons/fa";
import { IoVideocam } from "react-icons/io5";

import img1 from "../../../../assets/images/servicesPage/img1.jpeg";
import img2 from "../../../../assets/images/servicesPage/img2.jpg";
import img3 from "../../../../assets/images/servicesPage/img3.jpg";
import img4 from "../../../../assets/images/servicesPage/img4.jpg";
import img5 from "../../../../assets/images/servicesPage/img5.jpg";
import img6 from "../../../../assets/images/servicesPage/img6.jpg";
import img7 from "../../../../assets/images/servicesPage/img7.png";
import img8 from "../../../../assets/images/servicesPage/img8.png";

// import Footer from "../footer/footer";

// import { fetchCategoriesList } from "../../../../../API/apiBoxs";

import styles from "./home.module.scss";

const images = [img1, img2, img3, img4, img5];

interface Child {
  _id: string;
  group_title: string | null;
  category_title: string | null;
  title: string;
  external_website: string | null;
  processes: string;
  level: string;
}

interface Data {
  title: string | null;
  processes: number;
  _children: Child[];
}

const Home: React.FC = (): React.ReactElement => {
  const [isLoading, setIsLoading] = useState(true);
  const sliderRef = useRef<SliderRef>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      sliderRef.current.scroll(direction);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  const [categories, setCategories] = useState([]);

  //   useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const data = await fetchCategoriesList();
  //         setCategories(data);
  //       } catch (error) {
  //         console.error("خطا در دریافت داده‌ها:", error);
  //       }
  //     };

  //     fetchData();
  //   }, []);

  return (
    <>
      <Row>
        <Header />
      </Row>
      <Row className={styles.home}>
        <Row className={styles.section1}>
          <Row>
            <Col lg={6}>
              <IconText
                icon={IoMusicalNotes}
                text=""
                className={styles.iconText1}
                backgroundColor="rgba(42, 45, 48, 0.5)"
                size={40}
                hoverTextColor="#FFA500"
                hoverIconColor="#FFA500"
              />
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize1} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
              >
                دسترسی به تمام{" "}
                <span className={stylesText.fancyUnderline}>وی اس تی</span> ها و{" "}
                <span className={stylesText.fancyUnderline}>پلاگین</span> های
                میکس و مسترینگ
              </Text>
            </Col>

            <Col lg={3}>
              <Banner
                src={img1}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
            <Col lg={3}>
              <Banner
                src={img2}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
          </Row>
          <Row>
            <Col lg={2}>
              <Banner
                src={img3}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
            <Col lg={2}>
              <Banner
                src={img4}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
            <Col lg={2}>
              <Banner
                src={img5}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
            <Col lg={2}>
              <Banner
                src={img6}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
            <Col lg={2}>
              <Banner
                src={img7}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
            <Col lg={2}>
              <Banner
                src={img1}
                width="100%"
                height="100%"
                borderRadius={20}
                hoverText="این متن روی تصویر هنگام هاور نمایش داده می‌شود"
              />
            </Col>
          </Row>
        </Row>
        <Row className={styles.section2}>
          <Col lg={6} className={styles.leftCol}>
            <IconText
              icon={FaAngleDoubleLeft}
              text="پیشنهاد های ویژه سایت"
              className={styles.iconText2}
              backgroundColor="rgba(42, 45, 48, 0)"
              size={40}
              hoverTextColor="#FFA500"
              hoverIconColor="#FFA500"
              textColor="#FFFFFF"
            />
            <Text
              className={`${stylesText.tColor8} ${stylesText.tSize2} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
            >
              در این بخش سایت پلاگین ها و وی اس تی های پرکاربرد و لوپ و سمپل های
              ویژه معرفی می شود .
            </Text>

            <Row className={styles.buttonsRow}>
              <Col lg={2}>
                <Button
                  size="large"
                  styleType="bPrimary1"
                  borderRadius="bRoundedMedium"
                  fontWeight="bNormal"
                  fontFamily="vazir"
                  onClick={() => handleScroll("right")}
                >
                  <FaAngleRight className={styles.icon} />
                </Button>
              </Col>
              <Col lg={2}>
                <Button
                  size="large"
                  styleType="bPrimary1"
                  borderRadius="bRoundedMedium"
                  fontWeight="bNormal"
                  fontFamily="vazir"
                  onClick={() => handleScroll("left")}
                >
                  <FaAngleLeft className={styles.icon} />
                </Button>
              </Col>
            </Row>
          </Col>

          <Col lg={6}>
            <HorizontalImageSlider
              ref={sliderRef}
              images={images}
              height="250px"
              imagesToShow={2}
              showNavButtons={false}
            />
          </Col>
        </Row>
        <Row className={styles.section3}>
          <Col lg={8}>
            <Row>
              <Col lg={10}>
                <IconText
                  icon={HiViewGrid}
                  text="آخرین مطالب سایت"
                  className={styles.iconText2}
                  backgroundColor="rgba(42, 45, 48, 0)"
                  size={40}
                  hoverTextColor="#FFA500"
                  hoverIconColor="#FFA500"
                  textColor="#FFFFFF"
                />
              </Col>
              <Col lg={2}>
                <Button
                  size="large"
                  styleType="bPrimary3"
                  borderRadius="bRoundedLarge"
                  fontWeight="bNormal"
                  fontFamily="vazir"
                  label=" مشاهده همه"
                >
                  <FaArrowLeftLong className={styles.icon} />
                </Button>
              </Col>
            </Row>
            <Row className={styles.headerStyle}>
              <Divider color="#787878" thickness="1px" />
            </Row>
            <Row>
              <Col lg={3}>
                <Text
                  className={`${stylesText.tColor1} ${stylesText.tSize3} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
                >
                  مرتب سازی بر اساس:
                </Text>
              </Col>
              <Col lg={2}>
                <Button
                  size="large"
                  styleType="bPrimary3"
                  borderRadius="bRoundedLarge"
                  fontWeight="bNormal"
                  fontFamily="vazir"
                  label=" جدیدترین"
                />
              </Col>
              <Col lg={2}>
                <Button
                  size="large"
                  styleType="bPrimary3"
                  borderRadius="bRoundedLarge"
                  fontWeight="bNormal"
                  fontFamily="vazir"
                  label=" پربازدیدترین"
                />
              </Col>
            </Row>
            <Row className={styles.section4}>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
            </Row>
            <Row className={styles.section4}>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
            </Row>
            <Row className={styles.section4}>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
              <Col lg={4}>
                <Box
                  className={styles.box}
                  header={{
                    left: [],
                    center: [<img className={styles.img8} src={img8} />],
                    right: [],
                  }}
                  body={{
                    left: [
                      <Text
                        className={`${stylesText.tColor1} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1}`}
                      >
                        دانلود وی اس تی Audio Modeling SWAM BUNDLE 2024.11
                      </Text>,
                      <Text
                        className={`${stylesText.tColor12} ${stylesText.tSize7} ${stylesText.tMarginTop3} ${stylesText.tFont1} ${stylesText.truncateText}`}
                      >
                        باندل Audio Modeling SWAM 2024 یک مجموعه جامع از وی اس
                        تی‌های سازهای تک‌نوازی است که با هدف ارائه صداهایی
                        واقع‌گرایانه و احساسی برای موسیقی‌دانان و تهیه‌کنندگان
                        طراحی شده است. این باندل پیشرفته شامل سازهای زیر می‌شود:
                        - سازهای زهی تک‌نوازی SWAM: ویولن، ویولا، ویولنسل و
                        کنترباس - سازهای بادی چوبی تک‌نوازی SWAM: کلارینت،
                        ساکسوفون، فلوت و نی‌های دوبل - سازهای بادی برنجی
                        تک‌نوازی SWAM: ترومپت، ترومبون، هورن و توبا این باندل از
                        تکنولوژی مدل‌سازی فیزیکی پیشرفته استفاده می‌کند تا رفتار
                        سازهای واقعی را شبیه‌سازی کند. این تکنولوژی به کاربران
                        امکان می‌دهد تا بر اجرای موسیقی و بیانات مختلف سازها به
                        صورت آنی کنترل داشته باشند. باندل SWAM 2024 یک ابزار
                        ارزشمند برای آهنگسازان، تنظیم‌کنندگان و تهیه‌کنندگان است
                        که به دنبال ایجاد تنظیمات ارکسترال زنده یا پروژه‌های
                        موسیقی با کیفیت بالا هستند. این وی اس تی‌ها می‌توانند
                        احساس طبیعی و زنده‌ای به موسیقی شما اضافه کنند و آزادی
                        خلاقیت در تنظیم و اجرا را به حداکثر برسانند.
                      </Text>,
                    ],
                    center: [],
                    right: [],
                  }}
                  footer={{
                    left: [
                      <IconText
                        icon={CiCalendar}
                        text="1851"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    center: [
                      <IconText
                        icon={FaRegCommentAlt}
                        text="0"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                    right: [
                      <IconText
                        icon={CiCalendar}
                        text="1404/05/17"
                        className={styles.iconText3}
                        backgroundColor="rgba(42, 45, 48, 0)"
                        size={20}
                        hoverTextColor="#FFA500"
                        hoverIconColor="#FFA500"
                        textColor="#FFFFFF"
                      />,
                    ],
                  }}
                />
              </Col>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                وی اس تی آهنگسازی
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize5} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                لوپ طوری بروز ترین و کامل ترین مرجع وی اس تی های آهنگسازی می
                باشد که میتوانید جدیدترین وی اس تی ها از وبسایت لوپ طوری دانلود
                کنید .
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                لوپ و سمپل
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize5} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                وبسایت لوپ طوری گسترده ترین بانک لوپ و سمپل را دارا می باشد. که
                تعدادی زیادی از این موارد به صورت رایگان قابل دانلود است.
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                پلاگین های میکس و مسترینگ
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize5} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                آخرین ورژن تمامی پلاگین های میکس و مسترینگ در وبسایت لوپ طوری
                موجود است.
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                بانک کانتکت
              </Text>
            </Row>
            <Row className={styles.section6}>
              <Text
                className={`${stylesText.tColor1} ${stylesText.tSize5} ${stylesText.tNormal} ${stylesText.tFont1} `}
              >
                جدید ترین بانک های کانتکت در تمامی شاخه های موزیک برای دانلود در
                وبسایت لوپ طوری موجود است.
              </Text>
            </Row>
          </Col>
          <Col lg={4} className={styles.section5}>
            <Box
              className={styles.box2}
              header={{
                left: [
                  <Button
                    size="large"
                    styleType="bPrimary2"
                    borderRadius="bRoundedLarge"
                    fontWeight="bNormal"
                    fontFamily="vazir"
                    label="هفته"
                  />,
                ],
                center: [
                  <Button
                    size="large"
                    styleType="bPrimary2"
                    borderRadius="bRoundedLarge"
                    fontWeight="bNormal"
                    fontFamily="vazir"
                    label="ماه"
                  />,
                ],
                right: [
                  <Button
                    size="large"
                    styleType="bPrimary2"
                    borderRadius="bRoundedLarge"
                    fontWeight="bNormal"
                    fontFamily="vazir"
                    label="سال"
                  />,
                ],
              }}
              body={{
                left: [],
                center: [<Divider color="#787878" thickness="1px" />],
                right: [],
              }}
              footer={{
                left: [],
                center: [],
                right: [],
              }}
            />
            <Box
              className={styles.box2}
              header={{
                left: [
                  <IconText
                    icon={HiViewGrid}
                    text="دسته بندی های محبوب"
                    className={styles.iconText1}
                    backgroundColor="rgba(42, 45, 48, 0)"
                    size={30}
                    hoverTextColor="#FFA500"
                    hoverIconColor="#FFA500"
                  />,
                ],
                center: [],
                right: [],
              }}
              body={{
                left: [
                  <Box
                    className={styles.box3}
                    header={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                    body={{
                      left: [],
                      center: [
                        <Button
                          size="large"
                          styleType="bPrimary11"
                          borderRadius="bRoundedLarge"
                          fontWeight="bNormal"
                          fontFamily="vazir"
                        >
                          <FaArrowLeftLong className={styles.icon} />
                        </Button>,
                        <Text
                          className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
                        >
                          وی اس تی آهنگسازی
                        </Text>,
                      ],
                      right: [],
                    }}
                    footer={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                  />,
                ],
                center: [],
                right: [
                  <Box
                    className={styles.box3}
                    header={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                    body={{
                      left: [],
                      center: [
                        <Button
                          size="large"
                          styleType="bPrimary11"
                          borderRadius="bRoundedLarge"
                          fontWeight="bNormal"
                          fontFamily="vazir"
                        >
                          <FaArrowLeftLong className={styles.icon} />
                        </Button>,
                        <Text
                          className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
                        >
                          پلاگین میکس
                        </Text>,
                      ],
                      right: [],
                    }}
                    footer={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                  />,
                ],
              }}
              footer={{
                left: [
                  <Box
                    className={styles.box3}
                    header={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                    body={{
                      left: [],
                      center: [
                        <Button
                          size="large"
                          styleType="bPrimary11"
                          borderRadius="bRoundedLarge"
                          fontWeight="bNormal"
                          fontFamily="vazir"
                        >
                          <FaArrowLeftLong className={styles.icon} />
                        </Button>,
                        <Text
                          className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
                        >
                          بانک کانتکت
                        </Text>,
                      ],
                      right: [],
                    }}
                    footer={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                  />,
                ],
                center: [],
                right: [
                  <Box
                    className={styles.box3}
                    header={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                    body={{
                      left: [],
                      center: [
                        <Button
                          size="large"
                          styleType="bPrimary11"
                          borderRadius="bRoundedLarge"
                          fontWeight="bNormal"
                          fontFamily="vazir"
                        >
                          <FaArrowLeftLong className={styles.icon} />
                        </Button>,
                        <Text
                          className={`${stylesText.tColor1} ${stylesText.tSize4} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
                        >
                          لوپ و سمپل
                        </Text>,
                      ],
                      right: [],
                    }}
                    footer={{
                      left: [],
                      center: [],
                      right: [],
                    }}
                  />,
                ],
              }}
            />
            <Box
              className={styles.box2}
              header={{
                left: [],
                center: [],
                right: [],
              }}
              body={{
                left: [
                  <IconText
                    icon={IoVideocam}
                    text="آموزش های ویدیویی"
                    className={styles.iconText1}
                    backgroundColor="rgba(42, 45, 48, 0)"
                    size={30}
                    hoverTextColor="#FFA500"
                    hoverIconColor="#FFA500"
                  />,
                ],
                center: [],
                right: [],
              }}
              footer={{
                left: [],
                center: [],
                right: [],
              }}
            />
          </Col>
        </Row>
      </Row>

      {/* <Row>
        <Footer />
      </Row> */}
    </>
  );
};

export default Home;
