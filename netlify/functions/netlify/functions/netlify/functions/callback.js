exports.handler = async (event) => {
  // Kie.ai akan POST ke sini saat ada update (text/first/complete)
  // Kita cukup return 200 agar dianggap sukses
  // Bisa log body jika mau debug: console.log(event.body);
  return { statusCode: 200, body: 'Callback received' };
};
