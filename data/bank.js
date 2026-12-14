// Registry global bank soal SKD CPNS agar kompatibel offline (file://) maupun HTTP server.
window.CPNS_BANK = window.CPNS_BANK || [];

window.registerCPNSQuestions = function registerCPNSQuestions(list) {
  if (!Array.isArray(list)) return;
  for (let i = 0; i < list.length; i++) {
    window.CPNS_BANK.push(list[i]);
  }
};
