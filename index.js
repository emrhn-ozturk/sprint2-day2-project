const macOzeti = (evSahibiTakim, deplasmanTakimi) => {
    const sonuc = [];
    let evSahibiToplam = 0;
    let deplasmanToplam = 0;
  
    for (let i = 1; i <= 4; i++) {
      const evSkor = Math.floor(Math.random() * 15) + 12;
      const deplasmanSkor = Math.floor(Math.random() * 15) + 12;
  
      evSahibiToplam += evSkor;
      deplasmanToplam += deplasmanSkor;
      sonuc.push(
        `${i}. Periyot: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} ${deplasmanTakimi} `
      );
    }
    if (evSahibiToplam > deplasmanToplam) {
      sonuc.push(
        `Maç Sonucu: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} kazandı`
      );
    } else if (evSahibiToplam < deplasmanToplam) {
      sonuc.push(
        `Maç Sonucu: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} kaybetti`
      );
    } else {
      sonuc.push(
        `Maç ${evSahibiToplam} - ${deplasmanToplam} ile uzatmalara gitti`
      );
    }
  
    return sonuc;
  };
  
  module.exports = macOzeti;