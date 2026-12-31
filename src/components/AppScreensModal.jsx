import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import PropTypes from "prop-types";
import "../styles/Portfolio.scss";

import homeDesktop from "../assets/app-screens/home-desktop.webp";
import homeMobile from "../assets/app-screens/home-mobile.webp";
import alertsDesktop from "../assets/app-screens/alerts-desktop.webp";
import alertsMobile from "../assets/app-screens/alerts-mobile.webp";
import watchlistDesktop from "../assets/app-screens/watchlist-desktop.webp";
import watchlistMobile from "../assets/app-screens/watchlist-mobile.webp";
import productDesktop from "../assets/app-screens/product-desktop.webp";
import productMobile from "../assets/app-screens/product-mobile.webp";
import alertModalDesktop from "../assets/app-screens/alert-modal-desktop.webp";
import alertModalMobile from "../assets/app-screens/alert-modal-mobile.webp";

const VIEWS = [
  {
    label: "Home — live stock grid",
    desktop: homeDesktop,
    mobile: homeMobile,
    caption:
      "Every product with live stock counts, category and status filters, and grid, list or text views.",
  },
  {
    label: "Alerts feed",
    desktop: alertsDesktop,
    mobile: alertsMobile,
    caption:
      "Restocks, low stock, price changes and sell-outs, filterable by type and size, with the full story beside each one.",
  },
  {
    label: "Watchlist",
    desktop: watchlistDesktop,
    mobile: watchlistMobile,
    caption:
      "Watched products with stock by size and color, and what each one notifies about.",
  },
  {
    label: "Product detail",
    desktop: productDesktop,
    mobile: productMobile,
    caption:
      "Photos, stock for every size and color, drop date and size chart.",
  },
  {
    label: "Custom alerts",
    desktop: alertModalDesktop,
    mobile: alertModalMobile,
    caption:
      "Pick exactly which sizes and colors to watch.",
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
