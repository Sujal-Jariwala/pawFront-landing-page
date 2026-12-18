/**
 * The category filter chips, alphabetical. Questions.astro's script shows only the
 * ones with questions under the current tab, and adds the close button to
 * the active chip.
 */
export default function Chips() {
  return (
    <>
      <div className="help-support__chip" data-motion="pop" data-chip="accountAccess">
        <button className="help-support__chip-button">Account &amp; Access</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="accountPrivacy">
        <button className="help-support__chip-button">Account &amp; Privacy</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="accountManagement">
        <button className="help-support__chip-button">Account Management</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="appTechnicalIssues">
        <button className="help-support__chip-button">App &amp; Technical Issues</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="bookingsScheduling">
        <button className="help-support__chip-button">Bookings &amp; Scheduling</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="businessGrowth" hidden>
        <button className="help-support__chip-button">Business Growth</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="cancellationsModifications">
        <button className="help-support__chip-button">Cancellations &amp; Modifications</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="communication">
        <button className="help-support__chip-button">Communication</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="communityEvents">
        <button className="help-support__chip-button">Community Events</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="disputesResolutions">
        <button className="help-support__chip-button">Disputes &amp; Resolutions</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="gettingStarted">
        <button className="help-support__chip-button">Getting Started</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="myServices" hidden>
        <button className="help-support__chip-button">My Services</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="offPlatformActivities">
        <button className="help-support__chip-button">Off Platform Activities</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="pawfrontServices">
        <button className="help-support__chip-button">Pawfront Services</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="pawprintsReviews">
        <button className="help-support__chip-button">PawPrints &amp; Reviews</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="paymentsPayouts" hidden>
        <button className="help-support__chip-button">Payments &amp; Payouts</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="paymentsRefunds">
        <button className="help-support__chip-button">Payments &amp; Refunds</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="petReturns" hidden>
        <button className="help-support__chip-button">Pet Returns</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="petsIServe" hidden>
        <button className="help-support__chip-button">Pets I Serve</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="privacy">
        <button className="help-support__chip-button">Privacy</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="profileVisibility">
        <button className="help-support__chip-button">Profile &amp; Visibility</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="safetyIncidents">
        <button className="help-support__chip-button">Safety &amp; Incidents</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="teamStaffManagement" hidden>
        <button className="help-support__chip-button">Team &amp; Staff Management</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="workingCapacity" hidden>
        <button className="help-support__chip-button">Working Capacity</button>
      </div>
      <div className="help-support__chip" data-motion="pop" data-chip="workingHoursTimeOff" hidden>
        <button className="help-support__chip-button">Working Hours &amp; Time Off</button>
      </div>
    </>
  );
}
