import React from 'react';
import Image from 'next/image';
import styles from './index.module.css';



export default function Page() {
  return (
    <div className={styles.layout}>
      {/* Header Section */}
      <header className={styles.header}>
        <div className={styles.headerTop}>
          {/* 좌측 로고 */}
          <div className={styles.headerTopLeft}>
            <Image
              src="/logo.png"
              alt="29CM Logo"
              width={60}
              height={18}
              className={styles.logo}
            />
          </div>
          
          {/* 우측 메뉴 */}
          <div className={styles.headerTopRight}>
            <div className={styles.topMenuItems}>
              <div className={styles.topMenuItem}>
                <Image
                  src="/icons/profile.png"
                  alt="마이페이지"
                  width={18}
                  height={18}
                  className={styles.menuIcon}
                />
                <span>mypage</span>
              </div>
              <div className={styles.topMenuItem}>
                <Image
                  src="/icons/heart.png"
                  alt="mylike"
                  width={18}
                  height={18}
                  className={styles.menuIcon}
                />
                <span>mylike</span>
              </div>
              <div className={styles.topMenuItem}>
                <Image
                  src="/icons/cart.png"
                  alt="shoppingbag"
                  width={18}
                  height={18}
                  className={styles.menuIcon}
                />
                <span>shoppingbag</span>
              </div>
              <div className={styles.topMenuItem}>
                <Image
                  src="/icons/lock.png"
                  alt="login"
                  width={18}
                  height={18}
                  className={styles.menuIcon}
                />
                <span>login</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.headerBody}>
          <div className={styles.headerBodyTop}>
            <div className={styles.headerBodyLeftTop}>
              <div className={styles.headerBodyLeftTopMenu}>
                <span>Special-Order</span>
                <span>Showcase</span>
                <span>PT</span>
                <span>29Magazine</span>
              </div>
            </div>
            <div className={styles.headerBodyRightTop}>
              <button className={styles.searchButton}>
                <Image
                  src="/icons/search.png"
                  alt="검색"
                  width={44}
                  height={44}
                  className={styles.searchIcon}
                />
              </button>
            </div>
          </div>
          <div className={styles.headerBodyBottom}>
            <div className={styles.headerBodyBottomLeft}>
              <div className={styles.mainCategories}>
                <span>BEST</span>
                <span>WOMEN</span>
                <span>MEN</span>
                <span>INTERIOR</span>
                <span>KITCHEN</span>
                <span>ELECTRONICS</span>
                <span>DIGITAL</span>
                <span>BEAUTY</span>
                <span>FOOD</span>
                <span>LEISURE</span>
                <span>KIDS</span>
                <span>CULTURE</span>
                <span>EARTH</span>
              </div>
            </div>
            <div className={styles.verticalDivider}></div>
            <div className={styles.headerBodyBottomRight}>
              <div className={styles.subCategories}>
                <span>Event</span>
                <span>Lookbook</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.body}>
        <div className={styles.bodyContainer}>
          {/* Body Left Section */}
          <div className={styles.bodyLeft}>
            <div className={styles.bodyLeftImgArea}>
              <Image
                src="/main-left/1.png"
                alt="메인 이미지 1"
                width={500}
                height={967}
                className={styles.bodyLeftImg}
              />
            </div>
            <div className={styles.bodyLeftImgArea}>
              <Image
                src="/main-left/2.png"
                alt="메인 이미지 2"
                width={500}
                height={967}
                className={styles.bodyLeftImg}
              />
            </div>
            <div className={styles.bodyLeftImgArea}>
              <Image
                src="/main-left/3.png"
                alt="메인 이미지 3"
                width={500}
                height={967}
                className={styles.bodyLeftImg}
              />
            </div>
            <div className={styles.bodyLeftImgArea}>
              <Image
                src="/main-left/4.png"
                alt="메인 이미지 4"
                width={500}
                height={967}
                className={styles.bodyLeftImg}
              />
            </div>
          </div>

          {/* Body Right Section */}
          <div className={styles.bodyRight}>
            {/* Body Right Image Area - 2개 가로 정렬 */}
            <div className={styles.bodyRightImgContainer}>
              <div className={styles.bodyRightImgArea}>
                <Image
                  src="/main-right/Gridcell → Link-1.png"
                  alt="메인 배경 이미지 1"
                  width={700}
                  height={966}
                  className={styles.bodyRightImg}
                />
              </div>
              <div className={styles.bodyRightImgArea}>
                <Image
                  src="/main-right/Gridcell → Link.png"
                  alt="메인 배경 이미지 2"
                  width={700}
                  height={966}
                  className={styles.bodyRightImg}
                />
              </div>
            </div>

            {/* Body Right Cards */}
            <div className={styles.bodyRightCards}>
              {/* Card Row 1 */}
              <div className={styles.cardRow}>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-0.png"
                      alt="상품 1"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>과거와 현재의 교차</h3>
                    <p className={styles.description}>고전적인 테일러링과 낭만을 현대적으로 재해석한 낫띵리튼을 가장 먼저 소개해요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>낫띵리튼</p>
                          <p className={styles.addItemMiddleText}>클래식 테일러드 재킷</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>189,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-1.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>낫띵리튼</p>
                          <p className={styles.addItemMiddleText}>모던 울 코트</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>225,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-1.png"
                      alt="상품 2"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>크루의 손끝에서 완성된 가방</h3>
                    <p className={styles.description}>유르트 크루가 디자인부터 제작까지 참여한 크래프트 에디션을 확인해 보세요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-2.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-3.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Row 2 */}
              <div className={styles.cardRow}>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-2.png"
                      alt="상품 3"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>특별한 가을 스타일링</h3>
                    <p className={styles.description}>데베시용의 모카신과 함께 나만의 가을 스타일링을 완성하세요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-4.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-5.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-3.png"
                      alt="상품 4"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>다가온 가을을 위해</h3>
                    <p className={styles.description}>아침저녁으로 신성한 기온에 어울리는 아웃도어 상품들만 모았어요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-3.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-7.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Row 3 */}
              <div className={styles.cardRow}>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-4.png"
                      alt="상품 5"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>과거와 현재의 교차</h3>
                    <p className={styles.description}>고전적인 테일러링과 낭만을 현대적으로 재해석한 낫띵리튼을 가장 먼저 소개해요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-2.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-6.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-5.png"
                      alt="상품 6"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>다가온 가을을 위해</h3>
                    <p className={styles.description}>아침저녁으로 신성한 기온에 어울리는 아웃도어 상품들만 모았어요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-3.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-6.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Row 4 */}
              <div className={styles.cardRow}>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-6.png"
                      alt="상품 7"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>과거와 현재의 교차</h3>
                    <p className={styles.description}>고전적인 테일러링과 낭만을 현대적으로 재해석한 낫띵리튼을 가장 먼저 소개해요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-3.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-6.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.bodyRightCard}>
                  <div className={styles.imgSection}>
                    <Image
                      src="/product/Link-7.png"
                      alt="상품 8"
                      width={489}
                      height={489}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.contents}>
                    <h3 className={styles.title}>다가온 가을을 위해</h3>
                    <p className={styles.description}>아침저녁으로 신성한 기온에 어울리는 아웃도어 상품들만 모았어요.</p>
                  </div>
                  <div className={styles.addItemsWrap}>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-3.png"
                          alt="추가 상품 1"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>25%</span>
                            <span className={styles.addItemBottomRightText}>89,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                    <div className={styles.addItem}>
                      <div className={styles.addItemContentWrap}>
                        <Image
                          src="/main-right/Border-6.png"
                          alt="추가 상품 2"
                          width={56}
                          height={56}
                          className={styles.addItemImage}
                        />
                        <div className={styles.addItemTextArea}>
                          <p className={styles.addItemTopText}>브랜드명</p>
                          <p className={styles.addItemMiddleText}>상품명이 여기에 표시됩니다</p>
                          <div className={styles.addItemBottomTextContainer}>
                            <span className={styles.addItemBottomLeftText}>30%</span>
                            <span className={styles.addItemBottomRightText}>125,000원</span>
                          </div>
                        </div>
                        <Image
                          src="/icons/like.png"
                          alt="좋아요"
                          width={52}
                          height={52}
                          className={styles.addItemLikeIcon}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerTopLeft}>
            <div className={styles.customerServiceTitle}>
              고객센터 1660-2929
            </div>
            <div className={styles.operatingHours}>
              운영시간: 평일 09:00 ~ 18:00 (점심시간 12:00 ~ 13:00 제외)
            </div>
            <div className={styles.bottomSection}>
              <div className={styles.buttonGroup}>
                <button className={styles.serviceButton}>
                  <span>FAQ</span>
                  <Image
                    src="/icons/right-arrow.png"
                    alt="화살표"
                    width={12}
                    height={12}
                    className={styles.arrowIcon}
                  />
                </button>
                <button className={styles.serviceButton}>
                  <span>1:1문의</span>
                  <Image
                    src="/icons/right-arrow.png"
                    alt="화살표"
                    width={12}
                    height={12}
                    className={styles.arrowIcon}
                  />
                </button>
              </div>
              <div className={styles.iconButtonGroup}>
                <button className={styles.iconButton}>
                  <Image
                    src="/btn/instagram.png"
                    alt="인스타그램"
                    width={30}
                    height={30}
                    className={styles.socialIcon}
                  />
                </button>
                <button className={styles.iconButton}>
                  <Image
                    src="/btn/youtube.png"
                    alt="유튜브"
                    width={30}
                    height={30}
                    className={styles.socialIcon}
                  />
                </button>
                <button className={styles.iconButton}>
                  <Image
                    src="/btn/apple.png"
                    alt="앱스토어"
                    width={30}
                    height={30}
                    className={styles.socialIcon}
                  />
                </button>
                <button className={styles.iconButton}>
                  <Image
                    src="/btn/google-playstore.png"
                    alt="구글플레이"
                    width={30}
                    height={30}
                    className={styles.socialIcon}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.divLine}>
        </div>
        <div className={styles.footerMiddle}>
          <div className={styles.footerMiddleLeft}>
            <div className={styles.noticeSection}>
              <h3 className={styles.noticeTitle}>NOTICE</h3>
              <ul className={styles.noticeList}>
                <li>[공지] 개인정보 보호 및 자사몰·직거래 유도 주의 요청</li>
                <li>[공지] 2025 추석 연휴 고객센터 휴무 및 배송/반품 일정 안내</li>
                <li>[공지] 개인정보 처리방침 개정 예정 안내 (시행일: 2025년 9월 24일)</li>
                <li>[공지] 재입고 알림 및 상품 옵션별 배송일정 서비스 개선 안내</li>
                <li>[공지] 개인정보처리방침 개정 예정 안내(시행일: 2025년 9월5일)</li>
              </ul>
            </div>
          </div>
          <div className={styles.footerMiddleRight}>
            <div className={styles.footerMiddleRightBox}>
              <div className={styles.footerBox}>
                <h4 className={styles.boxTitle}>ABOUT US</h4>
                <ul className={styles.boxList}>
                  <li>29CM 소개</li>
                  <li>인재채용</li>
                  <li>상시 할인 혜택</li>
                </ul>
              </div>
              <div className={styles.footerBox}>
                <h4 className={styles.boxTitle}>MY ORDER</h4>
                <ul className={styles.boxList}>
                  <li>주문배송</li>
                  <li>취소/교환/반품 내역</li>
                  <li>상품리뷰 내역</li>
                  <li>증빙서류발급</li>
                </ul>
              </div>
              <div className={styles.footerBox}>
                <h4 className={styles.boxTitle}>MY ACCOUNT</h4>
                <ul className={styles.boxList}>
                  <li>회원정보수정</li>
                  <li>나의 멤버십 등급</li>
                  <li>마일리지현황</li>
                  <li>쿠폰</li>
                </ul>
              </div>
              <div className={styles.footerBox}>
                <h4 className={styles.boxTitle}>HELP</h4>
                <ul className={styles.boxList}>
                  <li>1:1 문의</li>
                  <li>입점 및 제휴 문의</li>
                  <li>상품 Q&A내역</li>
                  <li>공지사항</li>
                  <li>FAQ</li>
                  <li>고객의 소리</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.divLine}>

        </div>
        <div className={styles.footerBottom}>
          <div className={styles.footerBottomContent}>
            {/* 상단 메뉴 */}
            <div className={styles.footerBottomMenu}>
              <span className={styles.privacyPolicy}>개인정보 처리방침</span>
              <div className={styles.menuDivider}></div>
              <span className={styles.menuItem}>이용약관</span>
              <div className={styles.menuDivider}></div>
              <span className={styles.menuItem}>분쟁해결기준</span>
              <div className={styles.menuDivider}></div>
              <span className={styles.menuItem}>안전거래센터</span>
              <div className={styles.menuDivider}></div>
              <span className={styles.menuItem}>결제대행 위탁사</span>
            </div>

            {/* 회사 정보 첫 번째 줄 */}
            <div className={styles.companyInfoFirst}>
              <span>상호명: (주)무신사</span>
              <span>사업장소재지: 서울특별시 성동구 아차산로 13길 11, 1층 (성수동2가, 무신사캠퍼스 N1)</span>
              <span>팩스: 070-8622-7737</span>
              <span>사업자등록번호: 211-88-79575</span>
              <span>통신판매업신고: 2022-서울성동-01952</span>
              <button className={styles.businessInfoButton}>사업자정보확인</button>
            </div>

            {/* 회사 정보 두 번째 줄 */}
            <div className={styles.companyInfoSecond}>
              <span>전화번호: 1660-2929</span>
              <span>이메일: customer@29cm.co.kr</span>
              <span>대표: 조만호, 박준모</span>
              <span>호스팅서비스: (주)무신사</span>
            </div>

            {/* 면책 조항 */}
            <div className={styles.disclaimer}>
              <div className={styles.disclaimerFirstLine}>
                일부 상품의 경우 29CM는 통신판매의 당사자가 아닌 통신판매중개자로서 상품, 상품정보, 거래에 대한 책임이 제한될 수 있으므로, 각 상품 페이지에서 구체적인 내용을 확인하시기 바랍니다.
              </div>
              <div className={styles.disclaimerSecondLine}>
                당사는 고객님이 현금 결제한 금액에 대해 우리은행과 채무지급보증 계약을 체결하여 안전거래를 보장하고 있습니다. <span className={styles.underlineText}>서비스 가입 사실 확인</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
    
  );
};

