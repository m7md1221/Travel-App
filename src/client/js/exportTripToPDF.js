export function exportTripToPDF(tripData) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);

    // إضافة الصورة في حال وجودها
    if (tripData.cityImageUrl) {
        doc.addImage(tripData.cityImageUrl, 'JPEG', 10, 10, 180, 120);
    }

    // إضافة العنوان الرئيسي
    doc.setFontSize(20);
    doc.text('Trip Details', 10, 140);

    // إضافة تفاصيل الرحلة
    doc.setFontSize(16);
    doc.text(`Place: ${tripData.place}`, 10, 150);
    doc.text(`Country: ${tripData.country}`, 10, 160);
    doc.text(`Date of Travel: ${tripData.date}`, 10, 170);
    doc.text(`End of Trip: ${tripData.formattedEndDate}`, 10, 180);
    doc.text(`Duration of Trip: ${tripData.tripDays} days`, 10, 190);
    doc.text(`Latitude: ${tripData.lat}`, 10, 200);
    doc.text(`Longitude: ${tripData.lng}`, 10, 210);
    doc.text(`Country Code: ${tripData.countryCode}`, 10, 220);

    // إضافة قائمة الأعمال
    let yPosition = 230;
    doc.text(`Todo List:`, 10, yPosition);
    tripData.todoList.forEach((item, index) => {
        yPosition += 10;
        doc.text(`${index + 1}. ${item}`, 10, yPosition);
    });

    // إضافة قائمة التعبئة
    yPosition += 10;
    doc.text(`Packing List:`, 10, yPosition);
    tripData.packingList.forEach((item, index) => {
        yPosition += 10;
        doc.text(`${index + 1}. ${item}`, 10, yPosition);
    });

    // إضافة التوقعات الجوية
    yPosition += 10;
    doc.text(`Weather Forecast:`, 10, yPosition);
    tripData.weatherData.forEach((forecast, index) => {
        yPosition += 10;
        doc.text(`${index + 1}. ${new Date(forecast.dt * 1000).toLocaleDateString()}: ${forecast.main.temp}°C, ${forecast.weather[0].description}`, 10, yPosition);
    });

    // حفظ الملف كـ PDF
    doc.save(`${tripData.place}-trip-details.pdf`);
}
