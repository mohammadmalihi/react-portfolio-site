import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Row } from "../../../../components/gridLayout/gridLayout";
import Button from "../../../../components/btn/button";
import Text from "../../../../components/text/text";
import stylesText from "../../../../components/text/text.module.scss";
import IconText from "../../../../components/icon/icons";
import Divider from "../../../../components/divider/divider";
import ServicesSearch from "../../../../components/servicesSearch/serviceSearch";
import { GoPerson } from "react-icons/go";
import { HiViewGrid } from "react-icons/hi";
import { IoVideocam } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import { FaHardDrive } from "react-icons/fa6";

import logo from "../../../../assets/images/logo/logo (1).png";
import styles from "./header.module.scss";

const Header: React.FC = (): React.ReactElement => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalSuportOpen, setIsModalSuportOpen] = useState(false);

  const [modalContent, setModalContent] = useState<string>(
    "در حال دریافت اطلاعات..."
  );

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const navigate = useNavigate();

  // useEffect(() => {
  //   if (isModalOpen) {
  //     fetchProcessesTempIdentify()
  //       .then((response) => {
  //         setModalContent(response?.data || "داده‌ای یافت نشد");
  //       })
  //       .catch((error) => {
  //         console.error("خطا در دریافت اطلاعات:", error);
  //         setModalContent("خطا در دریافت اطلاعات");
  //       });
  //   }
  // }, [isModalOpen]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/rp/login");
  };

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  return (
    <>
      <Row className={styles.headerStyle}>
        <Row className="align-items-center">
          <Col lg={6} md={6} xs={12}>
            <img src={logo} className={styles.logoHeader} />
          </Col>
          <Col lg={6} md={6} xs={12}>
            <Text
              className={`${stylesText.tColor1} ${stylesText.tSize1} ${stylesText.tNormal} ${stylesText.tFont1} ${stylesText.tMarginTop3}`}
            >
              لوپ طوری
            </Text>
            <Text
              className={`${stylesText.tColor8} ${stylesText.tSize2} ${stylesText.tNormal} ${stylesText.tFont1}`}
            >
              مرجع دانلود نرم افزار های تولید موسیقی
            </Text>
          </Col>
        </Row>
        <Col lg={2} md={2} xs={2}>
          <Button
            size="large"
            styleType="bPrimary2"
            borderRadius="bRoundedLarge"
            fontWeight="bNormal"
            fontFamily="vazir"
            label=" ثبت نام/ورود "
          >
            <GoPerson className={styles.icon} />
          </Button>
        </Col>
      </Row>
      <Row className={styles.headerStyle}>
        <Divider color="#787878" thickness="1px" />
      </Row>
      <Row className={styles.menu}>
        <Col lg={7}>
          <Row>
            <Col lg={3}>
              <IconText
                icon={HiViewGrid}
                text="دسته بندی مطالب"
                className={styles.itemMenu}
                backgroundColor="#2a2d30"
                size={30}
                hoverTextColor="#FFA500"
                hoverIconColor="#FFA500"
              />
            </Col>
            <Col lg={3}>
              <IconText
                icon={IoVideocam}
                text="دوره های آموزشی"
                className={styles.itemMenu}
                backgroundColor="#2a2d30"
                size={30}
                hoverTextColor="#FFA500"
                hoverIconColor="#FFA500"
              />
            </Col>
            <Col lg={3}>
              <IconText
                icon={FaCartShopping}
                text="خرید اشتراک"
                className={styles.itemMenu}
                backgroundColor="#2a2d30"
                size={30}
                hoverTextColor="#FFA500"
                hoverIconColor="#FFA500"
              />
            </Col>
            <Col lg={3}>
              <IconText
                icon={FaHardDrive}
                text="خرید پکیج"
                className={styles.itemMenu}
                backgroundColor="#2a2d30"
                size={30}
                hoverTextColor="#FFA500"
                hoverIconColor="#FFA500"
              />
            </Col>
          </Row>
        </Col>
        <Col lg={5}>
          <ServicesSearch
            placeholder="جست و جوی خدمت"
            api="https://my.oghaf.ir/api/processes-temp/categories-list"
          />
        </Col>
      </Row>
    </>
  );
};

export default Header;
