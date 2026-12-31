import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import PropTypes from "prop-types";
import "../styles/Portfolio.scss";

import homeDesktop from "../assets/app-screens/home-desktop.jpg";
import homeMobile from "../assets/app-screens/home-mobile.jpg";
import alertsDesktop from "../assets/app-screens/alerts-desktop.jpg";
import alertsMobile from "../assets/app-screens/alerts-mobile.jpg";
import watchlistDesktop from "../assets/app-screens/watchlist-desktop.jpg";
import watchlistMobile from "../assets/app-screens/watchlist-mobile.jpg";
import productDesktop from "../assets/app-screens/product-desktop.jpg";
import productMobile from "../assets/app-screens/product-mobile.jpg";
import alertModalDesktop from "../assets/app-screens/alert-modal-desktop.jpg";
import alertModalMobile from "../assets/app-screens/alert-modal-mobile.jpg";

const VIEWS = [
  {
    label: "Home — live stock grid",
    desktop: homeDesktop,
    mobile: homeMobile,
    caption:
      "Every product and variant, polled in real time, with drop-day status badges.",
  },
  {
    label: "Alerts feed",
    desktop: alertsDesktop,
    mobile: alertsMobile,
    caption:
      "Push-notified events — restocks, low stock, price changes, sell-outs — filterable by type.",
  },
  {
    label: "Watchlist",
    desktop: watchlistDesktop,
    mobile: watchlistMobile,
    caption:
      "Per-product and per-variant subscriptions, each with independent notify-on flags.",
  },
  {
    label: "Product detail",
    desktop: productDesktop,
    mobile: productMobile,
    caption:
      "Per-size / per-color stock matrix, price-drop history, and drop schedule.",
  },
  {
    label: "Custom alerts",
    desktop: alertModalDesktop,
    mobile: alertModalMobile,
    caption:
      "Per-product notification controls — restock, low stock, sold out, discontinued, plus variant-specific alerts.",
  },
];

// A view is either a desktop + mobile pair, or a single `image` (with an optional `maxWidth`).
// Pass `grid` to lay single images out side by side (phone screenshots).
function AppScreensModal({ title = "OutlierTracker", views = VIEWS, grid = false }) {
  const [show, setShow] = useState(false);

  return (
    <>
      <Button
        className="projectLink screens-button"
        aria-label={`View App Screenshots: ${title}`}
        onClick={() => setShow(true)}
      >
        View App Screenshots
      </Button>

      <Modal
        show={show}
        aria-label={`${title} screenshots`}
        onHide={() => setShow(false)}
        animation={true}
        size="xl"
        centered
        scrollable
      >
        <Modal.Header bsPrefix="modal-header" closeButton>
          <div className="modal-title">
            <Modal.Title bsPrefix="modal-title">
              <h4 id="modal-titles">{title} — App UI</h4>
            </Modal.Title>
          </div>
        </Modal.Header>
        <Modal.Body>
          <Row>
            {views.map((view) => (
              <Col
                xs={grid ? 6 : 12}
                md={grid ? 4 : 12}
                className="app-screen-group"
                key={view.label}
              >
                <h5 className="app-screen-caption">{view.label}</h5>
                <p className="app-screen-sub">{view.caption}</p>
                {view.image ? (
                  <img
                    src={view.image}
                    alt={view.label}
                    className="app-screen-img app-screen-img--single"
                    style={{ maxWidth: `min(100%, ${view.maxWidth ?? 9999}px)` }}
                  />
                ) : (
                  <Row className="app-screen-row">
                    <Col xs={8} md={9}>
                      <img
                        src={view.desktop}
                        alt={`${view.label} on desktop`}
                        className="app-screen-img"
                      />
                    </Col>
                    <Col xs={4} md={3}>
                      <img
                        src={view.mobile}
                        alt={`${view.label} on mobile`}
                        className="app-screen-img app-screen-img--mobile"
                      />
                    </Col>
                  </Row>
                )}
              </Col>
            ))}
          </Row>
        </Modal.Body>
      </Modal>
    </>
  );
}

AppScreensModal.propTypes = {
  title: PropTypes.string,
  views: PropTypes.arrayOf(PropTypes.object),
  grid: PropTypes.bool,
};

export default AppScreensModal;
