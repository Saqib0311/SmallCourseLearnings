package com.example.assignment1;

import android.os.Bundle;
import android.view.View;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;

public class MenuActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_menu);

        TextView titlePurpose = findViewById(R.id.titlePurpose);
        TextView detailsPurpose = findViewById(R.id.detailsPurpose);

        TextView titleWebsite = findViewById(R.id.titleWebsite);
        TextView detailsWebsite = findViewById(R.id.detailsWebsite);

        TextView titleContact = findViewById(R.id.titleContact);
        TextView detailsContact = findViewById(R.id.detailsContact);

        // Toggle Purpose Details
        titlePurpose.setOnClickListener(v -> {
            toggleVisibility(detailsPurpose);
        });

        // Toggle Website Details
        titleWebsite.setOnClickListener(v -> {
            toggleVisibility(detailsWebsite);
        });

        // Toggle Contact Details
        titleContact.setOnClickListener(v -> {
            toggleVisibility(detailsContact);
        });
    }

    private void toggleVisibility(View view) {
        view.setVisibility(view.getVisibility() == View.VISIBLE ? View.GONE : View.VISIBLE);
    }
}
