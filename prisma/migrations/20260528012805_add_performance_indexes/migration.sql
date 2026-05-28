-- CreateIndex
CREATE INDEX "Ad_workerId_isActive_idx" ON "Ad"("workerId", "isActive");

-- CreateIndex
CREATE INDEX "Ad_categoryId_idx" ON "Ad"("categoryId");

-- CreateIndex
CREATE INDEX "Ad_categoryId_isActive_idx" ON "Ad"("categoryId", "isActive");

-- CreateIndex
CREATE INDEX "Ad_deletedAt_idx" ON "Ad"("deletedAt");

-- CreateIndex
CREATE INDEX "Ad_isActive_createdAt_idx" ON "Ad"("isActive", "createdAt");

-- CreateIndex
CREATE INDEX "Attachment_adId_idx" ON "Attachment"("adId");

-- CreateIndex
CREATE INDEX "Conversation_updatedAt_idx" ON "Conversation"("updatedAt");

-- CreateIndex
CREATE INDEX "ConversationParticipant_userId_idx" ON "ConversationParticipant"("userId");

-- CreateIndex
CREATE INDEX "Message_conversationId_createdAt_idx" ON "Message"("conversationId", "createdAt");

-- CreateIndex
CREATE INDEX "Message_conversationId_isRead_idx" ON "Message"("conversationId", "isRead");

-- CreateIndex
CREATE INDEX "Message_senderId_idx" ON "Message"("senderId");

-- CreateIndex
CREATE INDEX "Notification_userId_isRead_idx" ON "Notification"("userId", "isRead");

-- CreateIndex
CREATE INDEX "Notification_userId_createdAt_idx" ON "Notification"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Notification_deletedAt_idx" ON "Notification"("deletedAt");

-- CreateIndex
CREATE INDEX "Order_status_customerId_idx" ON "Order"("status", "customerId");

-- CreateIndex
CREATE INDEX "Order_deletedAt_idx" ON "Order"("deletedAt");

-- CreateIndex
CREATE INDEX "Order_createdAt_idx" ON "Order"("createdAt");

-- CreateIndex
CREATE INDEX "OrderDelivery_workerId_idx" ON "OrderDelivery"("workerId");

-- CreateIndex
CREATE INDEX "Payment_status_idx" ON "Payment"("status");

-- CreateIndex
CREATE INDEX "Payment_stripePaymentIntentId_idx" ON "Payment"("stripePaymentIntentId");

-- CreateIndex
CREATE INDEX "Proposal_workerId_idx" ON "Proposal"("workerId");

-- CreateIndex
CREATE INDEX "Proposal_status_idx" ON "Proposal"("status");

-- CreateIndex
CREATE INDEX "Proposal_workerId_status_idx" ON "Proposal"("workerId", "status");

-- CreateIndex
CREATE INDEX "Proposal_orderId_status_idx" ON "Proposal"("orderId", "status");

-- CreateIndex
CREATE INDEX "Review_workerId_idx" ON "Review"("workerId");

-- CreateIndex
CREATE INDEX "Review_customerId_idx" ON "Review"("customerId");

-- CreateIndex
CREATE INDEX "Review_workerId_type_idx" ON "Review"("workerId", "type");

-- CreateIndex
CREATE INDEX "SubSkill_skillId_idx" ON "SubSkill"("skillId");

-- CreateIndex
CREATE INDEX "User_accountStatus_idx" ON "User"("accountStatus");

-- CreateIndex
CREATE INDEX "User_accountType_accountStatus_idx" ON "User"("accountType", "accountStatus");

-- CreateIndex
CREATE INDEX "User_isOnline_idx" ON "User"("isOnline");

-- CreateIndex
CREATE INDEX "Verification_status_idx" ON "Verification"("status");

-- CreateIndex
CREATE INDEX "WalletTransaction_walletId_idx" ON "WalletTransaction"("walletId");

-- CreateIndex
CREATE INDEX "WalletTransaction_walletId_createdAt_idx" ON "WalletTransaction"("walletId", "createdAt");

-- CreateIndex
CREATE INDEX "WalletTransaction_orderId_idx" ON "WalletTransaction"("orderId");

-- CreateIndex
CREATE INDEX "WorkerProfile_country_idx" ON "WorkerProfile"("country");

-- CreateIndex
CREATE INDEX "WorkerProfile_country_city_idx" ON "WorkerProfile"("country", "city");

-- CreateIndex
CREATE INDEX "WorkerProfileDetail_workerId_idx" ON "WorkerProfileDetail"("workerId");

-- CreateIndex
CREATE INDEX "WorkerProfileDetail_skillId_idx" ON "WorkerProfileDetail"("skillId");

-- CreateIndex
CREATE INDEX "WorkerProfileDetail_subSkillId_idx" ON "WorkerProfileDetail"("subSkillId");

-- CreateIndex
CREATE INDEX "WorkerProfileDetail_workerId_skillId_idx" ON "WorkerProfileDetail"("workerId", "skillId");
