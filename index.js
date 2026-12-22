
document.addEventListener('DOMContentLoaded', function () {

    const seatContainer = document.getElementById('seat-container');
    const selectedSeatList = document.getElementById('selected-seat-list');
    const selectedCount = document.getElementById('selected-count');
    const seatsLeft = document.getElementById('seats-left');
    const totalPrice = document.getElementById('total-price');
    const discountPrice = document.getElementById('discount-price');
    const grandTotal = document.getElementById('grand-total');
    const couponInput = document.getElementById('coupon-input');
    const couponForm = document.getElementById('coupon-form');
    const applyCoupon = document.getElementById('apply-coupon');
    const discountRow = document.getElementById('discount-row');
    const passengerName = document.getElementById('passenger-name');
    const phoneNumber = document.getElementById('phone-number');
    const nextButton = document.getElementById('next-button');
    const successModal = document.getElementById('success-modal');
    const continueButton = document.getElementById('continue-button');

    const seatPrice = 550;
    const selectedSeats = [];
    const bookedSeats = [];

    let discountRate = 0;
    let couponApplied = false;

    // Generate 40 Seats
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

    seatContainer.innerHTML = '';

    for (let i = 0; i < rows.length; i++) {
        const rowLabel = document.createElement('div');

        rowLabel.innerText = rows[i];
        rowLabel.className = 'seat-row-label';
        seatContainer.appendChild(rowLabel);

        for (let j = 1; j <= 4; j++) {
            const seatName = rows[i] + j;
            const seat = document.createElement('button');

            seat.type = 'button';
            seat.className = 'seat-button';
            seat.dataset.seat = seatName;
            seat.innerText = seatName;
            seat.disabled = false;

            seat.addEventListener('click', function () {
                selectSeat(seat);
            });

            seatContainer.appendChild(seat);

            if (j === 2) {
                const aisle = document.createElement('div');
                aisle.className = 'seat-aisle';
                seatContainer.appendChild(aisle);
            }
        }
    }

    // Select and Unselect Seats
    function selectSeat(seat) {
        if (couponApplied || seat.disabled) {
            return;
        }

        const seatName = seat.dataset.seat;
        const seatIndex = selectedSeats.indexOf(seatName);

        if (seatIndex !== -1) {
            selectedSeats.splice(seatIndex, 1);
            seat.classList.remove('selected');
        } else {
            if (selectedSeats.length >= 4) {
                alert('You can select a maximum of 4 seats.');
                return;
            }

            selectedSeats.push(seatName);
            seat.classList.add('selected');
        }

        updateBookingSummary();
    }

    // Update Booking Summary
    function updateBookingSummary() {
        selectedSeatList.innerHTML = '';

        for (let i = 0; i < selectedSeats.length; i++) {
            const seatRow = document.createElement('div');

            seatRow.className = 'selected-seat-row';
            seatRow.innerHTML =
                '<span>' + selectedSeats[i] + '</span>' +
                '<span>Economy</span>' +
                '<span>' + seatPrice + '</span>';

            selectedSeatList.appendChild(seatRow);
        }

        selectedCount.innerText = selectedSeats.length;
        seatsLeft.innerText = 40 - bookedSeats.length - selectedSeats.length;
        totalPrice.innerText = selectedSeats.length * seatPrice;

        calculateGrandTotal();
        updateCouponButton();
        updateNextButton();
    }

    // Calculate Grand Total
    function calculateGrandTotal() {
        const total = selectedSeats.length * seatPrice;
        const discount = total * discountRate;

        discountPrice.innerText = discount;
        grandTotal.innerText = total - discount;
    }

    // Enable Coupon After 4 Seats
    function updateCouponButton() {
        applyCoupon.disabled = selectedSeats.length !== 4 || couponApplied;
    }

    // Apply Coupon
    applyCoupon.addEventListener('click', function () {
        const couponCode = couponInput.value.trim().toLowerCase();

        if (selectedSeats.length !== 4) {
            alert('Please select 4 seats to apply a coupon.');
            return;
        }

        if (couponCode === 'new15') {
            discountRate = 0.15;
        } else if (couponCode === 'couple 20') {
            discountRate = 0.20;
        } else {
            alert('Invalid coupon code.');
            return;
        }

        couponApplied = true;

        couponForm.classList.add('coupon-hidden');
        discountRow.classList.remove('hidden');

        calculateGrandTotal();
        updateCouponButton();

        alert('Coupon applied successfully!');
    });

    // Update Next Button
    function updateNextButton() {
        nextButton.disabled = !(
            selectedSeats.length > 0 &&
            passengerName.value.trim() !== '' &&
            phoneNumber.value.trim() !== ''
        );
    }

    passengerName.addEventListener('input', updateNextButton);
    phoneNumber.addEventListener('input', updateNextButton);

    // Show Success Modal
    nextButton.addEventListener('click', function () {
        if (selectedSeats.length === 0) {
            alert('Please select at least one seat.');
            return;
        }

        if (passengerName.value.trim() === '') {
            alert('Please enter your name.');
            return;
        }

        if (phoneNumber.value.trim() === '') {
            alert('Please enter your phone number.');
            return;
        }

        successModal.classList.add('show');
    });

    // Confirm Booking and Reset for Next Passenger
    continueButton.addEventListener('click', function () {

        // Save booked seats permanently during this page session
        selectedSeats.forEach(function (seatName) {
            bookedSeats.push(seatName);

            const seat = seatContainer.querySelector(
                '[data-seat="' + seatName + '"]'
            );

            if (seat) {
                seat.classList.remove('selected');
                seat.classList.add('booked');
                seat.disabled = true;
            }
        });

        // Resetscurrent passenger's booking
        selectedSeats.length = 0;
        discountRate = 0;
        couponApplied = false;

        // Reset coupon
        couponInput.value = '';
        couponForm.classList.remove('coupon-hidden');
        discountRow.classList.add('hidden');

        // Reset passenger information
        passengerName.value = '';
        phoneNumber.value = '';

        // Close success modal
        successModal.classList.remove('show');

        // Update booking information
        updateBookingSummary();
        updateCouponButton();
        updateNextButton();
    });

    updateBookingSummary();

});
