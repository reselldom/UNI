const MapEmbed = () => {
  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden border-2 border-border">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30420.846789!2d-72.6789!3d19.6167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb9e5c8c5f9c5f9%3A0x5f9c5f9c5f9c5f9c!2sGros-Morne%2C%20Haiti!5e0!3m2!1sen!2s!4v1234567890"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Carte de Gros-Morne, Artibonite, Haïti"
      />
    </div>
  );
};

export default MapEmbed;
