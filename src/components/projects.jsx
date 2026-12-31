import React from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import "../styles/Portfolio.scss";
import { GitHub, TrackChanges } from "@mui/icons-material";
import PosterModal from "./modal2";
import AppScreensModal from "./AppScreensModal";
import huf from "../assets/huf.webp";
import website from "../assets/personalWebsite.webp";
import hackmerced from "../assets/hackmerced.webp";
import devpost from "../assets/devpost-icon.svg";
import google from "../assets/google.svg";
import flyerscan from "../assets/FlyerScan.webp";
import gymlog from "../assets/gymlog.webp";
import valotracker from "../assets/valotracker.svg";
import captureplus from "../assets/captureplus.webp";
import { GYMLOG_VIEWS, VALOTRACKER_VIEWS, CAPTURE_VIEWS } from "./appScreens";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

function Projects() {
  return (
    <div className="projectsTab">
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img
              src={gymlog}
              width="100px"
              alt=""
              style={{ borderRadius: "22px" }}
            />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> GymLog </b>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              December 2026 - Present{" "}
            </p>
            <div className="project-actions">
              <a
                className="githubLink"
                href="https://github.com/LyJohnny/gymlog"
                target="_blank"
                rel="noreferrer"
              >
                <GitHub fontSize="large" style={{ color: "black" }} /> View on
                GitHub
              </a>
              <AppScreensModal title="GymLog" views={GYMLOG_VIEWS} grid />
            </div>
            <p id="project-description">
              A native iPhone and Apple Watch workout tracker, built to
              replace a paid app I was using every day at the gym to track my
              workouts and progression. It logs workouts from templates, shows
              the rest timer on the lock screen, saves to Apple Health, and
              keeps history, charts, personal records and weekly, monthly and
              yearly recaps.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/swift/swift-original.svg`}
              alt="swift-icon"
            />
            Swift
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/apple/apple-original.svg`}
              alt="apple-icon"
            />
            SwiftUI
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/xcode/xcode-original.svg`}
              alt="xcode-icon"
            />
            Xcode
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/git/git-original.svg`}
              alt="git-icon"
            />
            Git
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/claudecode/claudecode-original.svg`}
              alt="claudecode-icon"
            />
            Claude Code
          </span>
        </Row>
      </Container>
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img
              src={valotracker}
              width="100px"
              alt=""
              style={{ borderRadius: "22px" }}
            />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> ValoTracker </b>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              September 2026 - October 2026{" "}
            </p>
            <div className="project-actions">
              <a
                className="githubLink"
                href="https://github.com/LyJohnny/valotracker-showcase"
                target="_blank"
                rel="noreferrer"
              >
                <GitHub fontSize="large" style={{ color: "black" }} /> View on
                GitHub
              </a>
              <AppScreensModal title="ValoTracker" views={VALOTRACKER_VIEWS} />
            </div>
            <p id="project-description">
              A Valorant companion app that shows the daily store, match stats
              and skin collection, and sends a notification when a wishlisted
              skin is in the shop. It installs on a phone as a Progressive Web
              App. The repo includes demo data and a guide for running your
              own copy.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/nextjs/nextjs-original.svg`}
              alt="nextjs-icon"
            />
            Next.js
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/react/react-original.svg`}
              alt="react-icon"
            />
            React
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/typescript/typescript-original.svg`}
              alt="typescript-icon"
            />
            TypeScript
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/supabase/supabase-original.svg`}
              alt="supabase-icon"
            />
            Supabase
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/vercel/vercel-original.svg`}
              alt="vercel-icon"
            />
            Vercel
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/vitest/vitest-original.svg`}
              alt="vitest-icon"
            />
            Vitest
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/claudecode/claudecode-original.svg`}
              alt="claudecode-icon"
            />
            Claude Code
          </span>
        </Row>
      </Container>
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img
              src={captureplus}
              width="100px"
              alt=""
              style={{ borderRadius: "22px" }}
            />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> Capture + </b>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              July 2026 - Present{" "}
            </p>
            <div className="project-actions">
              <a
                className="githubLink"
                href="https://github.com/LyJohnny/capture-plus"
                target="_blank"
                rel="noreferrer"
              >
                <GitHub fontSize="large" style={{ color: "black" }} /> View on
                GitHub
              </a>
              <AppScreensModal title="Capture +" views={CAPTURE_VIEWS} />
            </div>
            <p id="project-description">
              A free Mac menu bar app built around the features I wanted on my
              own Mac. It records the screen with system and microphone audio,
              copies screenshots straight to the clipboard, marks them up, and
              keeps a short clipboard history. It also gives a mouse Windows-style scrolling while the trackpad stays natural, and makes
              Safari videos fill an ultrawide monitor by cropping the black
              bars or adjusting the zoom.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/swift/swift-original.svg`}
              alt="swift-icon"
            />
            Swift
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/apple/apple-original.svg`}
              alt="apple-icon"
            />
            AppKit + SwiftUI
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/xcode/xcode-original.svg`}
              alt="xcode-icon"
            />
            Xcode
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/git/git-original.svg`}
              alt="git-icon"
            />
            Git
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src={`${DEVICON}/claudecode/claudecode-original.svg`}
              alt="claudecode-icon"
            />
            Claude Code
          </span>
        </Row>
      </Container>
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <TrackChanges style={{ fontSize: "100px", color: "black" }} />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> OutlierTracker </b>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              April 2026 - Present{" "}
            </p>
            <AppScreensModal />
            <p id="project-description">
              A Progressive Web App designed to track real-time stock levels,
              drops, and price changes for a clothing brand. By pulling from the
              brand&apos;s public Sanity CMS and Shopify Storefront API, the app
              monitors product availability around the clock and sends push
              notifications the moment items drop, restock, or go on sale, on
              both desktop and mobile. Users can browse a live stock grid, keep a
              personal watchlist, and view a full history of every change.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
              alt="react-icon"
            />
            React
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg"
              alt="vite-icon"
            />
            Vite
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
              alt="typescript-icon"
            />
            TypeScript
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
              alt="node-icon"
            />
            Node
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
              alt="postgresql-icon"
            />
            PostgreSQL
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg"
              alt="supabase-icon"
            />
            Supabase
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg"
              alt="prisma-icon"
            />
            Prisma
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg"
              alt="vercel-icon"
            />
            Vercel
          </span>
        </Row>
      </Container>
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img src={flyerscan} width="100px" alt="" />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> FlyerScan </b>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              January 2023 - May 2023{" "}
            </p>
            <a
              className="githubLink"
              href="https://github.com/LyJohnny/FlyerScan"
              target="_blank"
              rel="noreferrer"
            >
              <GitHub fontSize="large" style={{ color: "black" }} /> View on
              GitHub
            </a>
            <a
              className="figmaLink"
              href="https://www.figma.com/file/sUUVQxGneejPU5kFZnObCc/FlyerScan?type=design&node-id=2%3A3&t=hCf43QzO486JfDMb-1"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                width="30px"
                alt=""
              />{" "}
              View on Figma
            </a>

            <p id="project-description">
              Progressive Web App designed to help students keep track of
              on-campus events by scanning event flyers and extracting event
              details into a personal calendar. Using Optical Character
              Recognition (OCR) and Named Entity Recognition (NER), the app
              identifies parameters pertaining to a calendar event on physical
              flyers and imports the data into the user’s personal calendar app.
              The user can confirm and edit any necessary changes using the
              app’s speech detection and keyboard text input.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg"
              alt="flask-icon"
            />
            Flask
          </span>
          <span className="tool-container">
            <img id="tool-icon2" src={google} alt="googlebert-icon" />
            Google BERT Model
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg"
              alt="html-icon"
            />
            HTML
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg"
              alt="css-icon"
            />
            CSS
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
              alt="javascript-icon"
            />
            JavaScript
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
              alt="bootstrap-icon"
            />
            Bootstrap
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg"
              alt="sqlite-icon"
            />
            SQLite
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
              alt="git-icon"
            />
            Git
          </span>
        </Row>
      </Container>
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/devicon/devicon-original.svg"
              width="100px"
              alt=""
            />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> DevTracker </b>
            <p style={{ fontSize: "15px" }}> Innovate To Grow </p>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              September 2022 - December 2022{" "}
            </p>

            <PosterModal />

            <p id="project-description">
              A Web application developed to allow product managers and
              developers to view performance metrics through Key Performance
              Indicator (KPI) reports. KPI reports are generated from
              information pulled from SVN server which are displayed dynamically
              through tables and graphs and organized by developer repositories.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
              alt="react-icon"
            />
            React
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
              alt="java-icon"
            />
            Java
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg"
              alt="springboot-icon"
            />
            Spring Boot
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
              alt="mysql-icon"
            />
            MYSQL
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
              alt="node-icon"
            />
            Node
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
              alt="git-icon"
            />
            Git
          </span>
        </Row>
      </Container>
      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img src={huf} width="100px" alt="" />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}>
              {" "}
              Hispanic Unity of Florida Website{" "}
            </b>
            <p style={{ fontSize: "15px" }}>
              {" "}
              JPMorganChase Code For Good{" "}
            </p>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              February 2022{" "}
            </p>
            <p id="project-description">
              Redesigned the user interface of the Hispanic Unity of Florida's
              website to simplify navigation and improve user experience.
              Streamlined website architecture by integrating an integrated
              video player, iframes to display external websites on the same
              page, and UI elements to highlight the organization's initiatives.
              Utilized brand colors and incorporated call-to-action buttons to
              direct visitors to desired areas of the website.
              {/* Website aimed to help the non-profit organization, Hispanic Unity of Florida, redesign
              and simplify their user interface. Streamlined the website's architecture to maintain continuity for users by
              implementing an integrated video player, iframes to display external websites on the same page, and 
              other UI elements to highlight the organization's various initiatives. Ensured that the website was both user-friendly 
              and visually appealing by utilizing the brand's colors throughout, and incorporating call-to-action buttons to direct visitors 
              to desired areas of the website.  */}
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg"
              alt="html-icon"
            />
            HTML
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg"
              alt="css-icon"
            />
            CSS
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
              alt="javascript-icon"
            />
            JavaScript
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
              alt="node-icon"
            />
            Node
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
              alt="bootstrap-icon"
            />
            Bootstrap
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
              alt="git-icon"
            />
            Git
          </span>
        </Row>
      </Container>

      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img src={hackmerced} width="100px" alt="" />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> Project Fliar </b>
            <p style={{ fontSize: "15px" }}>HackMerced</p>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              February 2020{" "}
            </p>
            <Row>
              <Col className="project-links-container">
                <a
                  className="githubLink"
                  href="https://github.com/LyJohnny/Project-Fliar-Hackmerced2020"
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHub fontSize="large" style={{ color: "black" }} /> View on
                  GitHub
                </a>
                <a
                  className="devpostLink"
                  href="https://devpost.com/software/project-fliar"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={devpost} width="35px" alt="" /> View on Devpost
                </a>
              </Col>
            </Row>
            <p id="project-description">
              Android Application aimed at reducing the time and materials
              needed for event planning and distribution of flyers. Streamlined
              the process of inputting event details into a personal Calendar by
              using an image-scanning feature to extract data such as event
              name, date, start/end time, and location.
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg"
              alt="androidstudio-icon"
            />
            Android Studio
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
              alt="java-icon"
            />
            Java
          </span>
          <span className="tool-container">
            <img id="tool-icon2" src={google} alt="googlemobilevision-icon" />
            Google Mobile Vision API
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
              alt="git-icon"
            />
            Git
          </span>
        </Row>
      </Container>

      <Container className="project-container">
        <Row>
          <Col className="logo-container" lg="auto">
            <img src={website} width="100px" alt="PersonalWebsiteIcon" />
          </Col>
          <Col lg>
            <b style={{ fontSize: "20px" }}> Personal Website </b>
            <p id="date" style={{ fontSize: "12px" }}>
              {" "}
              July 2022 - March 2023{" "}
            </p>
            <a
              className="githubLink"
              href="https://github.com/LyJohnny/react-personalwebsite"
              target="_blank"
              rel="noreferrer"
            >
              <GitHub fontSize="large" style={{ color: "black" }} /> View on
              GitHub
            </a>
            <p id="project-description">
              Personal website built from scratch with the help of React and
              Bootstrap.{" "}
            </p>
          </Col>
        </Row>
        <Row>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
              alt="react-icon"
            />
            React
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
              alt="node-icon"
            />
            Node
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"
              alt="bootstrap-icon"
            />
            Bootstrap
          </span>
          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg"
              alt="scss-icon"
            />
            Scss
          </span>

          <span className="tool-container">
            <img
              id="tool-icon2"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
              alt="git-icon"
            />
            Git
          </span>
        </Row>
      </Container>
    </div>
  );
}

export default Projects;
