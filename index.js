export default async function handler(req, res) {
  const {userId} = req.query;
    
  try {
     
    return res.status(200).json({
        success: true,
        data: { status: "idle", activities: [] },
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
    }
}