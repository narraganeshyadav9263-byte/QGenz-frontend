/**
 * Email Service - Currently disabled (SendGrid removed)
 * 
 * This service provides email functionality placeholders.
 * Email sending is not currently configured in the frontend.
 * 
 * Email functionality should be handled by the backend API.
 */

// Get support email from environment variables
const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || 'support@qgenz.com';

export const sendSupportReply = async (to, reply, originalMessage) => {
  try {
    console.log('[EMAIL] Support reply would be sent to:', to);
    console.log('[EMAIL] Subject: Reply to your support request - Qgenz');
    console.log('[EMAIL] Message:', reply);
    
    // TODO: Either handle emails through backend API or integrate an email service
    return { success: true, message: 'Email service disabled - check console logs' };
  } catch (error) {
    console.error('Error in support reply handler:', error);
    return { success: false, error: error.message };
  }
};

export const sendSupportConfirmation = async (to, name) => {
  try {
    console.log('[EMAIL] Support confirmation would be sent to:', to);
    console.log('[EMAIL] Subject: Support Request Received - Qgenz');
    console.log('[EMAIL] Name:', name);
    
    // TODO: Either handle emails through backend API or integrate an email service
    return { success: true, message: 'Email service disabled - check console logs' };
  } catch (error) {
    console.error('Error in support confirmation handler:', error);
    return { success: false, error: error.message };
  }
}; 